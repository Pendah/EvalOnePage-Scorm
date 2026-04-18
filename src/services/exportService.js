import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { getEvaluationStats } from '../utils/scoreCalculator';

/**
 * Service d'export PDF de l'évaluation
 */
class ExportService {
  /**
   * Génère et télécharge un PDF de l'évaluation.
   *
   * @param {Object} competencesData  – { categories: [...] }
   * @param {Object} responses        – { competenceId: valeurNumérique }
   * @param {string} remarks          – champ libre
   * @param {string} studentName      – nom de l'apprenant
   * @param {Object} config           – { evaluation: { niveaux: {...} } }
   * @param {string} [overrideDate]   – si fourni, utilise cette date ISO au lieu de maintenant
   */
  async exportToPDF(competencesData, responses, remarks, studentName, config, overrideDate) {
    const doc = new jsPDF();
    const niveaux = config?.evaluation?.niveaux || {};
    const stats = getEvaluationStats(competencesData.categories, responses);
    const dateStr = overrideDate
      ? new Date(overrideDate).toLocaleDateString('fr-FR')
      : new Date().toLocaleDateString('fr-FR');

    // ─── En-tête ────────────────────────────────────────────────────────
    doc.setFillColor(37, 99, 235); // primary-600
    doc.rect(0, 0, 210, 38, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text('Évaluation des compétences – Brasage', 14, 16);

    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`Apprenant : ${studentName}`, 14, 26);
    doc.text(`Date : ${dateStr}`, 14, 32);

    // Score en haut à droite
    doc.setFontSize(20);
    doc.setFont(undefined, 'bold');
    doc.text(`${stats.score}/100`, 170, 24, { align: 'right' });
    doc.setFontSize(9);
    doc.setFont(undefined, 'normal');
    doc.text('Score global', 170, 30, { align: 'right' });

    doc.setTextColor(0, 0, 0);

    // ─── Résumé distribution ────────────────────────────────────────────
    autoTable(doc, {
      startY: 46,
      head: [['Niveau', 'Compétences']],
      body: [
        ['Non acquis', stats.distribution.nonAcquis],
        ['Acquis', stats.distribution.acquis],
        ['Maîtrise', stats.distribution.maitrise],
      ],
      theme: 'grid',
      headStyles: { fillColor: [37, 99, 235] },
      styles: { fontSize: 9, cellPadding: 3 },
      columnStyles: { 1: { halign: 'center' } },
      margin: { left: 14, right: 14 },
      tableWidth: 80,
    });

    // ─── Détail par catégorie ────────────────────────────────────────────
    let y = (doc.lastAutoTable?.finalY ?? 80) + 10;

    for (const category of competencesData.categories) {
      if (y > 240) {
        doc.addPage();
        y = 20;
      }

      doc.setFontSize(11);
      doc.setFont(undefined, 'bold');
      doc.setTextColor(37, 99, 235);
      doc.text(category.titre, 14, y);
      doc.setTextColor(0, 0, 0);
      y += 4;

      const rows = category.competences.map(comp => {
        const val = responses[comp.id];
        let label = 'Non évaluée';
        if (val !== undefined && val !== null) {
          const found = Object.values(niveaux).find(n => n.valeur === val);
          if (found) label = found.label;
        }
        return [comp.libelle, label, comp.ponderation > 1 ? `×${comp.ponderation}` : '-'];
      });

      autoTable(doc, {
        startY: y,
        head: [['Compétence', 'Niveau', 'Pond.']],
        body: rows,
        theme: 'striped',
        headStyles: { fillColor: [71, 85, 105], fontSize: 8 },
        styles: { fontSize: 9, cellPadding: 3 },
        columnStyles: {
          0: { cellWidth: 'auto' },
          1: { cellWidth: 40 },
          2: { cellWidth: 16, halign: 'center' },
        },
        margin: { left: 14, right: 14 },
      });

      y = (doc.lastAutoTable?.finalY ?? y + 20) + 8;
    }

    // ─── Observations ────────────────────────────────────────────────────
    if (remarks && remarks.trim()) {
      if (y > 240) { doc.addPage(); y = 20; }

      doc.setFontSize(11);
      doc.setFont(undefined, 'bold');
      doc.setTextColor(37, 99, 235);
      doc.text('Observations / Remarques', 14, y);
      doc.setTextColor(0, 0, 0);
      y += 6;

      doc.setFontSize(9);
      doc.setFont(undefined, 'normal');
      const lines = doc.splitTextToSize(remarks.trim(), 182);
      doc.text(lines, 14, y);
    }

    // ─── Pied de page ────────────────────────────────────────────────────
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150);
      doc.text(
        `Page ${i}/${pageCount} – Généré le ${new Date().toLocaleDateString('fr-FR')}`,
        105, 290, { align: 'center' }
      );
    }

    const safeDate = (overrideDate ? new Date(overrideDate) : new Date())
      .toISOString().split('T')[0];
    const filename = `evaluation_${studentName.replace(/\s+/g, '_')}_${safeDate}.pdf`;
    doc.save(filename);
    return filename;
  }
}

export default new ExportService();
