import type { FotoLayanan } from "@/lib/types";

interface ServiceGalleryProps {
  photos: FotoLayanan[];
  activePhoto: string;
  onSelectPhoto: (url: string) => void;
}

export default function ServiceGallery({
  photos,
  activePhoto,
  onSelectPhoto,
}: ServiceGalleryProps) {
  return (
    <div className="space-y-3">
      <div className="relative h-72 sm:h-96 md:h-[420px] rounded-2xl overflow-hidden shadow-md bg-slate-100">
        <div
          className="w-full h-full bg-cover bg-center transition-all duration-300"
          style={{ backgroundImage: `url(${activePhoto})` }}
        />
      </div>
      {photos.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-2">
          {photos.map((photo, idx) => (
            <button
              key={photo.id_foto || idx}
              onClick={() => onSelectPhoto(photo.file_foto)}
              className={`relative w-20 h-16 sm:w-24 sm:h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                activePhoto === photo.file_foto
                  ? "border-blue-600 ring-2 ring-blue-300"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${photo.file_foto})` }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
