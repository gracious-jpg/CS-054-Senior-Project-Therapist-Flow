
export const pages = [
  "Dashboard",
  "Session Log",
  "Wellbeing Tracker",
  "Alert Settings",
  "Calendar",
  "Self Assessment"
] as const;

export type Page = (typeof pages)[number];

interface SidebarProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

function Sidebar({ activePage, setActivePage }: SidebarProps) {
  return (
    <aside className="sidebar">
      <h2 className="logo">TherapistFlow</h2>
      <p className="sidebar-label">WORKSPACE</p>

      <nav>
        {pages.map((page) => (
          <button
            key={page}
            className={activePage === page ? "nav-button active" : "nav-button"}
            onClick={() => setActivePage(page)}
            aria-current={activePage === page ? "page" : undefined}
          >
            {page}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
