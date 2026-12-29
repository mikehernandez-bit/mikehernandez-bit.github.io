import { Icon, Modal, assetUrl } from './components';

// All images are existing application captures, never generated substitutes.
export default function ImageGallery({ projects, currentId, onChange, onClose, t }) {
  const images = projects.filter((project) => project.image);
  const index = images.findIndex((project) => project.id === currentId);
  const current = images[index];
  if (!current) return null;

  const navigate = (direction) => onChange(images[(index + direction + images.length) % images.length].id);
  const onKeyDown = (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      navigate(event.key === 'ArrowLeft' ? -1 : 1);
    }
  };

  return <Modal title={current.name} closeLabel={t.close} onClose={onClose} onKeyDown={onKeyDown} className="image-dialog">
    <img key={current.id} src={assetUrl(current.image)} alt={current.imageAlt} />
    <div className="gallery-toolbar">
      <a className="gallery-original" href={assetUrl(current.image)} target="_blank" rel="noopener noreferrer">{t.originalImage}<Icon name="external" /></a>
      <div className="gallery-navigation" role="group" aria-label={t.galleryNavigation}>
        <button className="icon-button gallery-previous" aria-label={t.previousImage} onClick={() => navigate(-1)} disabled={images.length < 2}><Icon name="arrow" /></button>
        <span className="mono" role="status" aria-live="polite" aria-atomic="true"><span className="sr-only">{current.name}: </span>{String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span>
        <button className="icon-button" aria-label={t.nextImage} onClick={() => navigate(1)} disabled={images.length < 2}><Icon name="arrow" /></button>
      </div>
    </div>
    <p className="image-caption">{t.screenshot}</p>
  </Modal>;
}
