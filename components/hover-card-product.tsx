'use client';

import { useState } from 'react';

interface HoverCardProductProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  image?: string;
  features?: string[];
}

export function HoverCardProduct({
  title,
  description,
  icon,
  image,
  features,
}: HoverCardProductProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer h-full"
    >
      {image && (
        <div className="relative h-48 overflow-hidden bg-secondary">
          <img
            src={image}
            alt={title}
            className={`w-full h-full object-cover transition-transform duration-500 ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      )}
      <div className="p-6">
        <div className="flex items-start gap-4 mb-3">
          <div className="text-primary text-3xl flex-shrink-0 transform group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
          <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
        </div>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
          {description}
        </p>
        {features && features.length > 0 && (
          <div
            className={`space-y-2 transition-all duration-500 overflow-hidden ${
              isHovered ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            {features.map((feature, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-primary">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                {feature}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
