import React from 'react';
import { ServiceDetail } from '../../config/servicesData';
import { Link } from '../../router/Router';

/** Links a service page to its supporting guides and stack blueprints. */
export const RelatedReading: React.FC<{ service: ServiceDetail }> = ({ service }) => (
  <div className="flex flex-col gap-4 pt-4 sm:pt-6">
    <h3 className="font-sans font-normal text-[22px] sm:text-[28px] desktop:text-[30px] text-white">
      {service.title} Guides & Blueprints
    </h3>
    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 list-none p-0 m-0">
      {service.relatedReading.map((item) => (
        <li key={item.path}>
          <Link
            href={item.path}
            className="h-full p-4 sm:p-5 rounded-xl border border-white/10 hover:border-white/30 bg-white/[0.02] hover:bg-white/[0.04] transition-all no-underline flex items-baseline gap-3"
          >
            <span
              className="shrink-0 w-[68px] font-poppins text-[12px] font-medium"
              style={{ color: service.accentColor }}
            >
              {item.type}
            </span>
            <span className="font-poppins text-[14px] sm:text-[15px] text-white/85 leading-snug">{item.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export default RelatedReading;
