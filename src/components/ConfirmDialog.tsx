import React from 'react';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'info';
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title,
  message,
  confirmText = 'Delete',
  cancelText = 'Cancel',
  type = 'danger',
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  const getIcon = () => {
    switch (type) {
      case 'danger':
        return '⚠️';
      case 'warning':
        return '⚡';
      case 'info':
        return 'ℹ️';
      default:
        return '⚠️';
    }
  };

  const getConfirmButtonClass = () => {
    switch (type) {
      case 'danger':
        return 'btn-danger';
      case 'warning':
        return 'btn-warning';
      case 'info':
        return 'btn-info';
      default:
        return 'btn-danger';
    }
  };

  return (
    <div className="dialog-overlay">
      <div className="dialog-backdrop" onClick={onCancel} />
      <div className="dialog-container">
        <div className="dialog-content">
          <div className="dialog-header">
            <span className="dialog-icon">{getIcon()}</span>
            <h3 className="dialog-title">{title}</h3>
          </div>
          <p className="dialog-message">{message}</p>
          <div className="dialog-actions">
            <button
              className={`btn ${getConfirmButtonClass()}`}
              onClick={onConfirm}
            >
              {confirmText}
            </button>
            <button
              className="btn btn-secondary"
              onClick={onCancel}
            >
              {cancelText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
