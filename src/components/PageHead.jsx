export default function PageHead({ eyebrow, title, children, actions }) {
  return (
    <header className="page-head">
      <div className="page-head__text">
        {eyebrow && <p className="page-head__eyebrow">{eyebrow}</p>}
        <h2 className="page-head__title">{title}</h2>
        {children && <div className="page-head__lead">{children}</div>}
      </div>
      {actions && <div className="page-head__actions">{actions}</div>}
    </header>
  );
}
