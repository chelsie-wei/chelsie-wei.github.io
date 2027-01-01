export default function SiteNotice({ onDismiss }) {

  return (
    <aside className="site-notice" aria-label="About this website">
      <div className="site-notice-header">
        <span className="site-notice-label">.README</span>

        <button
          type="button"
          className="site-notice-close"
          aria-label="Dismiss website notice"
          onClick={onDismiss}
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>

      <p>
        I currently use this website to document technical projects
        that are not directly affiliated with my main research work.
        For a complete list of my ongoing and past projects, please
        refer to my C.V.. Thank you :)
      </p>
    </aside>
  );
}