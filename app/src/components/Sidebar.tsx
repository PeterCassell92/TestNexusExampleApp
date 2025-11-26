interface SidebarProps {
  expanded: boolean;
  onToggle: () => void;
  onMenuClick: (path: string) => void;
}

export function Sidebar({ expanded, onToggle, onMenuClick }: SidebarProps) {
  return (
    <div className={`sidebar ${expanded ? 'expanded' : ''}`} data-testid="sidebar">
      <button
        className="sidebar-toggle"
        onClick={onToggle}
        data-testid="sidebar-toggle"
        aria-label="Toggle sidebar"
      >
        {expanded ? '←' : '→'}
      </button>

      {expanded && (
        <ul className="sidebar-menu" data-testid="sidebar-menu">
          <li onClick={() => onMenuClick('/dashboard')} data-testid="menu-dashboard">
            Dashboard
          </li>
          <li onClick={() => onMenuClick('/accounts')} data-testid="menu-accounts">
            My Accounts
          </li>
          <li onClick={() => onMenuClick('/transactions')} data-testid="menu-transactions">
            Transactions
          </li>
          <li onClick={() => onMenuClick('/settings')} data-testid="menu-settings">
            Settings
          </li>
        </ul>
      )}
    </div>
  );
}
