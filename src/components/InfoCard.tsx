import React from 'react';

interface InfoCardProps {
  children: React.ReactNode;
  className?: string;
}

export default function InfoCard({ children, className = '' }: InfoCardProps) {
  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      {children}
    </div>
  );
}
