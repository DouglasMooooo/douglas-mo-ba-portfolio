import Image from "next/image";

interface PrototypeImage {
  src: string;
  title: string;
  description: string;
  alt: string;
}

export default function PrototypeGallery({ images }: { images: PrototypeImage[] }) {
  return <div className="grid gap-x-8 gap-y-10 lg:grid-cols-2">
    {images.map((image) => <figure key={image.src} className="border-t-2 border-teal-600 pt-4">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-soft">
        <Image src={image.src} alt={image.alt} width={1265} height={714} sizes="(min-width: 1024px) 48vw, 100vw" className="aspect-[16/9] h-auto w-full object-cover object-top" />
      </div>
      <figcaption className="mt-4">
        <p className="snapshot-label text-teal-700">Working prototype evidence</p>
        <h3 className="mt-2 font-bold">{image.title}</h3>
        <p className="mt-1 text-sm leading-6 text-slate-600">{image.description}</p>
      </figcaption>
    </figure>)}
  </div>;
}
