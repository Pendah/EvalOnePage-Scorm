import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, Table, Code, Loader2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import exportService from '../services/exportService';

/**
 * Composant pour l'export des données d'évaluation
 */
function ExportPanel({
  competencesData,
  responses,
  remarks,
  studentName,
  config,
  disabled = false
}) {
  const [isExporting, setIsExporting] = useState(null);

  const handleExport = async (format) => {
    if (disabled) return;

    try {
      setIsExporting(format);

      let filename;
      switch (format) {
        case 'pdf':
          filename = await exportService.exportToPDF(
            competencesData,
            responses,
            remarks,
            studentName,
            config
          );
          break;
        case 'excel':
          filename = await exportService.exportToExcel(
            competencesData,
            responses,
            remarks,
            studentName,
            config
          );
          break;
        case 'json':
          filename = await exportService.exportToJSON(
            competencesData,
            responses,
            remarks,
            studentName,
            config
          );
          break;
        default:
          throw new Error('Format non supporté');
      }

      toast.success(`Export ${format.toUpperCase()} réussi : ${filename}`, {
        duration: 4000,
      });

    } catch (error) {
      console.error(`Erreur export ${format}:`, error);
      toast.error(`Erreur lors de l'export ${format.toUpperCase()}`, {
        duration: 3000,
      });
    } finally {
      setIsExporting(null);
    }
  };

  const exportOptions = [
    {
      id: 'pdf',
      label: 'PDF',
      description: 'Rapport complet avec mise en forme',
      icon: FileText,
      color: 'text-red-600',
      bgColor: 'bg-red-50 hover:bg-red-100',
      borderColor: 'border-red-200',
    },
    {
      id: 'excel',
      label: 'Excel',
      description: 'Données tabulaires pour analyse',
      icon: Table,
      color: 'text-green-600',
      bgColor: 'bg-green-50 hover:bg-green-100',
      borderColor: 'border-green-200',
    },
    {
      id: 'json',
      label: 'JSON',
      description: 'Données brutes pour développeurs',
      icon: Code,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 hover:bg-blue-100',
      borderColor: 'border-blue-200',
    },
  ];

  if (!competencesData || Object.keys(responses).length === 0) {
    return (
      <div className="card">
        <div className="card-body text-center py-8">
          <Download className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">
            Export non disponible
          </h3>
          <p className="text-gray-500">
            Complétez l&apos;évaluation pour accéder aux options d&apos;export
          </p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="card-header">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary-100 rounded-lg">
            <Download className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Exporter l&apos;évaluation
            </h3>
            <p className="text-sm text-gray-500">
              Téléchargez vos résultats dans différents formats
            </p>
          </div>
        </div>
      </div>

      <div className="card-body">
        <div className="grid gap-4 sm:grid-cols-3">
          {exportOptions.map((option) => {
            const Icon = option.icon;
            const isLoading = isExporting === option.id;

            return (
              <motion.button
                key={option.id}
                onClick={() => handleExport(option.id)}
                disabled={disabled || isLoading}
                className={`
                  relative p-4 rounded-lg border-2 transition-all duration-200 text-left
                  ${option.bgColor} ${option.borderColor}
                  ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-medium active:scale-[0.98]'}
                `}
                whileHover={disabled ? {} : { y: -2 }}
                whileTap={disabled ? {} : { scale: 0.98 }}
              >
                {isLoading && (
                  <div className="absolute inset-0 bg-white/80 rounded-lg flex items-center justify-center">
                    <Loader2 className="w-6 h-6 animate-spin text-primary-600" />
                  </div>
                )}

                <div className="flex flex-col items-center text-center">
                  <Icon className={`w-8 h-8 ${option.color} mb-3`} />
                  <h4 className="font-semibold text-gray-900 mb-1">
                    {option.label}
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {option.description}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {disabled && (
          <motion.div
            className="mt-4 p-3 bg-warning-50 border border-warning-200 rounded-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-warning-500 rounded-full" />
              <span className="text-sm text-warning-800">
                Les exports seront disponibles après soumission de l&apos;évaluation
              </span>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export default ExportPanel;