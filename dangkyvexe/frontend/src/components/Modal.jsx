// Vị trí: frontend/src/components/Modal.jsx
import React from 'react';

// Icon Đóng (X)
const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);

const Modal = ({ show, onClose, title, children }) => {
    if (!show) {
        return null;
    }

    return (
        // Lớp nền mờ (Backdrop)
        <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center"
            onClick={onClose} // Nhấn ra ngoài để đóng
        >
            {/* Nội dung Modal */}
            <div
                className="bg-white rounded-lg shadow-2xl w-full max-w-lg m-4 z-50"
                style={{ animation: 'fadeIn 0.3s ease-out' }} // Thêm animation
                onClick={(e) => e.stopPropagation()} // Ngăn click bên trong làm đóng Modal
            >
                {/* Header */}
                <div className="flex justify-between items-center p-5 border-b border-gray-200">
                    <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition"
                    >
                        <CloseIcon />
                    </button>
                </div>

                {/* Body (Nơi chứa Form) */}
                <div className="p-6">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Modal;