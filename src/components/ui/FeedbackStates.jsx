import React from "react";

export const LoadingState = ({ message = "Loading dashboard insights..." }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-3xl animate-fade-in">
      <div className="relative w-12 h-12 mb-md">
        <div className="absolute inset-0 border-4 border-primary-container rounded-full opacity-35"></div>
        <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin"></div>
      </div>
      <p className="font-body-md text-body-md text-on-surface-variant animate-pulse">{message}</p>
    </div>
  );
};

export const ErrorState = ({ message = "Something went wrong.", onRetry }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-3xl text-center max-w-md mx-auto animate-fade-in">
      <span className="material-symbols-outlined text-[48px] text-error mb-md" style={{ fontVariationSettings: "'FILL' 0" }}>
        error_outline
      </span>
      <h3 className="font-title-lg text-title-lg text-on-surface mb-sm">Sync Error</h3>
      <p className="font-body-md text-body-md text-on-surface-variant mb-lg">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-sm bg-primary text-white font-title-md py-sm px-lg rounded-lg shadow-sm hover:scale-[0.98] active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">refresh</span>
          Retry Synchronizing
        </button>
      )}
    </div>
  );
};

export const EmptyState = ({ title = "No data found", message = "There is no information to display at this time.", icon = "folder_open" }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-3xl text-center max-w-md mx-auto animate-fade-in">
      <span className="material-symbols-outlined text-[48px] text-on-surface-variant/40 mb-md">
        {icon}
      </span>
      <h3 className="font-title-lg text-title-lg text-on-surface mb-sm">{title}</h3>
      <p className="font-body-md text-body-md text-on-surface-variant/80">{message}</p>
    </div>
  );
};
