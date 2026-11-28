import logoMark from '../assets/logo-mark.webp';

export default function LogoMark({ className = '' }) {
  return (
    <span
      className={`logo-mark ${className}`.trim()}
      style={{ '--logo-mask': `url(${logoMark})` }}
      aria-hidden="true"
    >
      <img className="logo-mark-img" src={logoMark} alt="" />
      <span className="logo-mark-fx">
        <span className="logo-mark-sheen" />
        <span className="logo-mark-signal logo-mark-signal-top" />
        <span className="logo-mark-signal logo-mark-signal-mid" />
        <span className="logo-mark-signal logo-mark-signal-bottom" />
        <span className="logo-mark-side logo-mark-side-tl" />
        <span className="logo-mark-side logo-mark-side-tr" />
        <span className="logo-mark-side logo-mark-side-bl" />
        <span className="logo-mark-side logo-mark-side-br" />
      </span>
    </span>
  );
}
