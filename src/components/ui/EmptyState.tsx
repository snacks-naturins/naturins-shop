import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBoxOpen } from '@fortawesome/free-solid-svg-icons';

interface EmptyStateProps {
  titulo?: string;
  descripcion?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function EmptyState({
  titulo = 'Sin resultados',
  descripcion = 'No encontramos productos que coincidan con tu búsqueda.',
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
      <FontAwesomeIcon icon={faBoxOpen} className="text-5xl text-[#F1860B]/40" />
      <h3 className="text-xl font-semibold text-[#733702]">{titulo}</h3>
      <p className="text-[#8B6B3D] max-w-sm">{descripcion}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-2 px-6 py-2 bg-[#F1860B] text-white rounded-xl font-semibold hover:bg-[#d97407] transition"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
