interface AccessLogEntryProps {
  tenant: string;
  property: string;
  action: "Entry" | "Exit";
  timestamp: string;
  method: string;
}

function AccessLogEntry({ tenant, property, action, timestamp, method }: AccessLogEntryProps) {
  const actionColor = action === "Entry" ? "text-green-600 bg-green-50" : "text-blue-600 bg-blue-50";
  const actionIcon = action === "Entry" ? (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
    </svg>
  ) : (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
  );

  return (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
      <div className="flex items-center space-x-4">
        <div className={`p-2 rounded-lg ${actionColor}`}>
          {actionIcon}
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <p className="font-medium text-gray-900">{tenant}</p>
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${actionColor}`}>
              {action}
            </span>
          </div>
          <p className="text-sm text-gray-600">{property}</p>
          <p className="text-xs text-gray-500">via {method}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm text-gray-900">{timestamp}</p>
      </div>
    </div>
  );
}

export default AccessLogEntry;