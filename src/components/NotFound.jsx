export default function NotFound({ onBack }) {
  return (
    <div className="auth">
      <div className="container auth-center container-sm">
        <div className="login-card p-4 text-center">
          <div className="brand-mark mx-auto">404</div>
          <h2 className="mt-2">Page not found</h2>
          <p className="muted">The page you are looking for doesn’t exist or has been moved.</p>
          {onBack && <button className="btn btn-primary full w-100 mt-2" onClick={onBack}>Go home</button>}
        </div>
      </div>
    </div>
  );
}
