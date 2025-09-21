import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-primary text-secondary scrollbar-minimal flex flex-col">
      {/* Minimal Header */}
      <header className="nav-header border-b border-gray-800/30">
        <div className="flex items-center justify-between px-8 py-4">
          <div className="flex items-center space-x-3">
            {/* Logo */}
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-lg shadow-lg shadow-red-500/20" />
            <span className="text-2xl font-light text-primary tracking-wide">Nivexa</span>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm text-secondary hover:text-primary transition-colors">Dashboard</a>
            <a href="#" className="text-sm text-tertiary hover:text-secondary transition-colors">Projects</a>
            <a href="#" className="text-sm text-tertiary hover:text-secondary transition-colors">Analytics</a>
            <a href="#" className="text-sm text-tertiary hover:text-secondary transition-colors">Settings</a>
          </nav>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <button className="text-tertiary hover:text-secondary transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <div className="w-8 h-8 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-12">
            <h1 className="text-4xl font-light text-primary mb-2">Welcome to Nivexa</h1>
            <p className="text-lg text-tertiary">Your intelligent workspace platform</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="card-flat p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-tertiary">Active Projects</span>
                <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="text-2xl font-light text-primary">0</div>
              <div className="text-xs text-tertiary mt-1">No projects yet</div>
            </div>

            <div className="card-flat p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-tertiary">Team Members</span>
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="text-2xl font-light text-primary">1</div>
              <div className="text-xs text-green-500 mt-1">Active</div>
            </div>

            <div className="card-flat p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-tertiary">Total Tasks</span>
                <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <div className="text-2xl font-light text-primary">0</div>
              <div className="text-xs text-tertiary mt-1">All completed</div>
            </div>

            <div className="card-flat p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-tertiary">Storage Used</span>
                <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
              <div className="text-2xl font-light text-primary">0 GB</div>
              <div className="text-xs text-tertiary mt-1">of 100 GB</div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            <div className="card-flat p-8 text-center hover:border-gray-700/50 transition-colors cursor-pointer">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-red-500/20 to-red-600/20 rounded-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <h3 className="text-lg font-light text-primary mb-2">Create Project</h3>
              <p className="text-sm text-tertiary">Start a new project workspace</p>
            </div>

            <div className="card-flat p-8 text-center hover:border-gray-700/50 transition-colors cursor-pointer">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              </div>
              <h3 className="text-lg font-light text-primary mb-2">Invite Team</h3>
              <p className="text-sm text-tertiary">Add members to collaborate</p>
            </div>

            <div className="card-flat p-8 text-center hover:border-gray-700/50 transition-colors cursor-pointer">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-light text-primary mb-2">View Analytics</h3>
              <p className="text-sm text-tertiary">Monitor your performance</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card-flat">
            <div className="p-6 border-b border-gray-800/30">
              <h2 className="text-lg font-light text-primary">Recent Activity</h2>
            </div>
            <div className="p-12 text-center">
              <svg className="w-16 h-16 mx-auto mb-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-tertiary">No recent activity</p>
              <p className="text-sm text-tertiary mt-2">Your activity will appear here</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800/30 px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="text-xs text-tertiary">© 2024 Nivexa. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-xs text-tertiary hover:text-secondary transition-colors">Privacy</a>
            <a href="#" className="text-xs text-tertiary hover:text-secondary transition-colors">Terms</a>
            <a href="#" className="text-xs text-tertiary hover:text-secondary transition-colors">Help</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;