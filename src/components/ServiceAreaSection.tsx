"use client";

import { useState } from "react";
import Image from "next/image";
import GoogleMapReact from 'google-map-react';

const locationsData = [
  { name: "Libertyville, IL", lat: 42.2831, lng: -87.9529 },
  { name: "Gurnee, IL", lat: 42.3736, lng: -87.9009 },
  { name: "Waukegan, IL", lat: 42.3636, lng: -87.8448 },
  { name: "Lake Forest, IL", lat: 42.2586, lng: -87.8406 },
  { name: "Highland Park, IL", lat: 42.1817, lng: -87.8003 },
  { name: "Northbrook, IL", lat: 42.1275, lng: -87.8289 },
  { name: "Evanston, IL", lat: 42.0451, lng: -87.6877 },
  { name: "Glenview, IL", lat: 42.0697, lng: -87.7878 },
  { name: "Wilmette, IL", lat: 42.0723, lng: -87.7228 },
  { name: "Winnetka, IL", lat: 42.1081, lng: -87.7359 },
  { name: "Skokie, IL", lat: 42.0324, lng: -87.7416 },
  { name: "Des Plaines, IL", lat: 42.0334, lng: -87.8834 },
  { name: "Arlington Heights, IL", lat: 42.0884, lng: -87.9806 },
  { name: "Schaumburg, IL", lat: 42.0334, lng: -88.0834 },
  { name: "Park Ridge, IL", lat: 42.0111, lng: -87.8406 },
  { name: "Niles, IL", lat: 42.0238, lng: -87.8068 },
  { name: "Norridge, IL", lat: 41.9567, lng: -87.8284 },
  { name: "Morton Grove, IL", lat: 42.0411, lng: -87.7839 },
  { name: "Buffalo Grove, IL", lat: 42.1641, lng: -87.9626 },
  { name: "Deerfield, IL", lat: 42.1711, lng: -87.8445 },
  { name: "Vernon Hills, IL", lat: 42.2317, lng: -87.9659 },
  { name: "Mundelein, IL", lat: 42.2657, lng: -88.0016 },
  { name: "Lake Bluff, IL", lat: 42.2789, lng: -87.8473 },
  { name: "Glencoe, IL", lat: 42.1350, lng: -87.7584 },
  { name: "Kenilworth, IL", lat: 42.0886, lng: -87.7126 },
  { name: "Northfield, IL", lat: 42.1009, lng: -87.7801 },
  { name: "Lincolnwood, IL", lat: 42.0003, lng: -87.7342 },
  { name: "Palatine, IL", lat: 42.1103, lng: -88.0342 },
  { name: "Rolling Meadows, IL", lat: 42.0772, lng: -88.0165 },
  { name: "Rosemont, IL", lat: 41.9868, lng: -87.8724 }
];

const services = ["Tuckpointing", "Brick Repair", "Historic Restoration", "Chimney Repair", "Stone Masonry", "Commercial Block"];
const images = [
  "/service-tuckpointing.png", 
  "/service-brick-repair.png", 
  "/service-historic.png", 
  "/service-chimney.png", 
  "/service-stone.png", 
  "/service-commercial.png"
];

const projects = locationsData.map((loc, i) => {
  const service = services[i % services.length];
  const img = images[i % images.length];
  return {
    id: i,
    category: service,
    title: `${service} Project`,
    address: loc.name,
    lat: loc.lat,
    lng: loc.lng,
    image: img,
    size: i % 3 === 0 ? "Commercial" : "Residential",
    distance: Math.floor(Math.random() * 25) + 1, // Mock distance in miles
    recent: Math.floor(Math.random() * 100), // Mock timestamp/recency score
  };
});

interface MapMarkerProps extends React.HTMLAttributes<HTMLDivElement> {
  lat?: number;
  lng?: number;
  $hover?: boolean;
  $dimensionKey?: string;
}

const MapMarker = ({ children, className, onClick, style }: MapMarkerProps) => (
  <div className={className} style={style} onClick={onClick}>
    {children}
  </div>
);

export default function ServiceAreaSection() {
  const [activeProject, setActiveProject] = useState(projects[0]);
  const [showPopup, setShowPopup] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [serviceFilter, setServiceFilter] = useState("Service Type");
  const [sizeFilter, setSizeFilter] = useState("Project Size");
  const [sortBy, setSortBy] = useState("Sort By");

  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.address.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesService = serviceFilter === "Service Type" || p.category === serviceFilter;
    const matchesSize = sizeFilter === "Project Size" || p.size === sizeFilter;
    return matchesSearch && matchesService && matchesSize;
  });

  if (sortBy === "Distance") {
    filteredProjects.sort((a, b) => a.distance - b.distance);
  } else if (sortBy === "Recent") {
    filteredProjects.sort((a, b) => b.recent - a.recent);
  }

  return (
    <section className="bg-[#FAF9F6] py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* Header Area */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-8">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl text-gray-900 tracking-tight leading-[1.1]">
            Trusted <span className="font-extrabold text-[#1a1a1a]">Masonry Experts In<br />
            Your Neighborhood</span> And Beyond
          </h2>
          
          <div className="flex items-center gap-2">
            <button className="bg-[#F4511E] hover:bg-[#D84315] text-white font-bold px-8 py-3.5 rounded-md transition-colors text-sm shadow-lg shadow-[#F4511E]/30">
              View All Locations
            </button>
            <button className="w-12 h-12 rounded-md bg-[#F4511E] hover:bg-[#D84315] text-white flex items-center justify-center transition-colors shadow-lg shadow-[#F4511E]/30 shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </button>
          </div>
        </div>

        {/* Dashboard UI Container */}
        <div className="w-full bg-white rounded-md p-4 sm:p-6 lg:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 flex flex-col gap-6 lg:gap-8">
          
          {/* Filters Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input 
                type="text"
                placeholder="Search locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#F5F5F5] text-gray-900 rounded-md pl-12 pr-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#F9A825] text-sm font-medium transition-all"
              />
            </div>
            
            <div className="relative">
              <select 
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
                className="w-full bg-[#F5F5F5] text-gray-700 rounded-md px-4 py-3.5 appearance-none focus:outline-none focus:ring-2 focus:ring-[#F9A825] text-sm font-medium cursor-pointer"
              >
                <option value="Service Type">Service Type</option>
                <option value="Tuckpointing">Tuckpointing</option>
                <option value="Brick Repair">Brick Repair</option>
                <option value="Historic Restoration">Historic Restoration</option>
                <option value="Chimney Repair">Chimney Repair</option>
                <option value="Stone Masonry">Stone Masonry</option>
                <option value="Commercial Block">Commercial Block</option>
              </select>
              <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            <div className="relative">
              <select 
                value={sizeFilter}
                onChange={(e) => setSizeFilter(e.target.value)}
                className="w-full bg-[#F5F5F5] text-gray-700 rounded-md px-4 py-3.5 appearance-none focus:outline-none focus:ring-2 focus:ring-[#F9A825] text-sm font-medium cursor-pointer"
              >
                <option value="Project Size">Project Size</option>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
              </select>
              <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            <div className="relative">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-[#F5F5F5] text-gray-700 rounded-md px-4 py-3.5 appearance-none focus:outline-none focus:ring-2 focus:ring-[#F9A825] text-sm font-medium cursor-pointer"
              >
                <option value="Sort By">Sort By</option>
                <option value="Distance">Distance</option>
                <option value="Recent">Recent</option>
              </select>
              <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Main Content Split */}
          <div className="flex flex-col lg:flex-row gap-6 h-[800px] lg:h-[600px]">
             
             {/* Left List */}
             <div className="w-full lg:w-[35%] flex flex-col h-full bg-white">
                <h3 className="text-gray-900 font-bold mb-4 px-2">Found {filteredProjects.length} Places Around You</h3>
                
                <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar flex flex-col gap-4">
                  {filteredProjects.map((proj) => (
                    <div 
                      key={proj.id}
                      onClick={() => { setActiveProject(proj); setShowPopup(true); }}
                      className={`flex flex-col sm:flex-row gap-4 p-3 rounded-md cursor-pointer transition-all duration-300 border-2 ${activeProject.id === proj.id ? 'border-[#F9A825] bg-gray-50 shadow-sm' : 'border-transparent hover:border-gray-100 hover:bg-gray-50'}`}
                    >
                       <div className="relative w-full sm:w-28 aspect-video sm:aspect-square rounded-md overflow-hidden shrink-0">
                          <Image src={proj.image} fill className="object-cover" alt={proj.title} unoptimized />
                       </div>
                       <div className="flex flex-col justify-center py-1">
                          <span className="bg-[#F9A825] text-[#1a1209] text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-sm w-fit mb-2">
                            {proj.category}
                          </span>
                          <h4 className="font-bold text-gray-900 text-sm sm:text-base mb-1">{proj.title}</h4>
                          <div className="flex items-start text-gray-500 text-xs sm:text-sm">
                            <svg className="w-4 h-4 mr-1 shrink-0 text-[#F4511E] mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {proj.address}
                          </div>
                       </div>
                    </div>
                  ))}
                  
                  {filteredProjects.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                      No projects found in this area.
                    </div>
                  )}
                </div>
             </div>

              <div className="w-full lg:w-[65%] h-full rounded-md overflow-hidden shadow-inner relative border border-gray-100 bg-gray-100">
                <GoogleMapReact
                  bootstrapURLKeys={{ key: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "" }} 
                  defaultCenter={{ lat: 42.1081, lng: -87.7359 }}
                  center={{ lat: activeProject.lat, lng: activeProject.lng }}
                  defaultZoom={11}
                  options={{ gestureHandling: 'greedy' }}
                >
                  
                  {/* Custom Image Markers */}
                  {filteredProjects.map((proj) => {
                    const isActive = proj.id === activeProject.id;
                    return (
                      <MapMarker
                        key={proj.id}
                        lat={proj.lat}
                        lng={proj.lng}
                        onClick={(e: React.MouseEvent) => {
                          e.stopPropagation();
                          setActiveProject(proj);
                          setShowPopup(true);
                        }}
                        className="absolute -translate-x-1/2 -translate-y-full cursor-pointer z-10"
                      >
                         <div className={`relative group transition-transform duration-300 ${isActive ? 'scale-125 z-20' : 'scale-100 hover:scale-110 hover:z-20'}`}>
                            {/* Pin Container */}
                            <div className={`w-9 h-9 rounded-md border-2 overflow-hidden shadow-lg ${isActive ? 'border-[#F4511E]' : 'border-white'} group-hover:border-[#F4511E]`}>
                               <Image src="/hero-masonry.png" fill className="object-cover" alt="Delta Masonry Marker" unoptimized />
                            </div>
                            {/* Pin Point */}
                            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-4" style={{ clipPath: 'polygon(50% 100%, 0 0, 100% 0)' }}>
                               <div className={`w-full h-full ${isActive ? 'bg-[#F4511E]' : 'bg-white'} group-hover:bg-[#F4511E]`}></div>
                            </div>
                         </div>
                      </MapMarker>
                    );
                  })}
                  
                  {/* Active Project Pop-up Details Card */}
                  {activeProject && showPopup && (
                    <MapMarker 
                      key={`popup-${activeProject.id}`}
                      lat={activeProject.lat} 
                      lng={activeProject.lng} 
                      className="absolute -translate-x-1/2 bottom-12 mb-2 z-30"
                    >
                       <div className="holo-glass bg-black/40 backdrop-blur-md p-3 rounded-md shadow-[0_10px_40px_rgba(0,0,0,0.5)] border border-white/20 w-64 flex flex-col gap-2 cursor-default pointer-events-auto transition-all animate-in fade-in zoom-in duration-200">
                          
                          {/* Top Row: Title + Close Button */}
                          <div className="flex justify-between items-start mb-0.5">
                            <h4 className="font-bold text-white text-sm leading-tight pr-2">{activeProject.title}</h4>
                            <button 
                              onClick={(e) => { e.stopPropagation(); setShowPopup(false); }} 
                              className="w-6 h-6 rounded-md bg-white/10 text-gray-300 flex items-center justify-center hover:bg-white/20 hover:text-white transition-colors shrink-0"
                            >
                               <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                 <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                               </svg>
                            </button>
                          </div>

                          {/* Image */}
                          <div className="w-full relative h-[120px] rounded-sm overflow-hidden shrink-0 border border-white/10">
                             <Image src={activeProject.image} fill className="object-cover" alt={activeProject.title} unoptimized />
                          </div>
                          
                          {/* Address & Badge */}
                          <div className="flex flex-col gap-1.5 mt-1">
                            <span className="text-gray-300 text-[11px] leading-tight flex items-start">
                              <svg className="w-3 h-3 mr-1 shrink-0 text-[#F4511E] mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                              </svg>
                              {activeProject.address}, IL, USA
                            </span>
                            <span className="bg-[#F9A825]/20 text-[#F9A825] border border-[#F9A825]/40 text-[10px] font-bold px-2 py-0.5 rounded-sm w-fit">
                              {activeProject.category}
                            </span>
                          </div>

                       </div>
                    </MapMarker>
                  )}
                </GoogleMapReact>
             </div>

          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1; 
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #F4511E; 
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #d84315; 
        }
      `}} />
    </section>
  );
}
