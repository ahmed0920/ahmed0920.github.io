import { useApp } from '../context';
import { marquee } from '../data';

export default function Marquee() {
  const { t } = useApp();
  const items = marquee.map((item) => t(item));

  const track = (hidden) => (
    <div className="marquee-group" aria-hidden={hidden ? 'true' : undefined}>
      {items.map((item, index) => (
        <span key={`${item}-${index}`}><i aria-hidden="true">✳</i>{item}</span>
      ))}
    </div>
  );

  return (
    <div className="marquee" role="region" aria-label={items.join(' · ')}>
      <div className="marquee-track">
        {track(false)}
        {track(true)}
      </div>
    </div>
  );
}
