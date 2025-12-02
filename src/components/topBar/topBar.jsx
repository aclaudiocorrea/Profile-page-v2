import { useState, useEffect } from 'react';
import {
  RiCalendarLine,
  RiArrowDownSLine,
  RiHome5Line,
  RiCompassLine,
  RiGroupLine,
  RiFileList3Line
} from 'react-icons/ri';

export default function PerfilSocial() {

  const primaryColor = '#6B1818';

  return (

    <div className="shadow-md">
      {/* Barra superior */}
      <div style={{ backgroundColor: primaryColor }} className="w-full">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between">
            <div className="text-white font-bold text-xl">Logo</div>

            <div className="flex items-center space-x-6">
              <div className="hidden md:flex space-x-4">
                <button className="text-white px-3 py-1 rounded hover:bg-white hover:bg-opacity-20">Sobre</button>
                <button className="text-white px-3 py-1 rounded hover:bg-white hover:bg-opacity-20">Contato</button>
                <button className="text-white px-3 py-1 rounded hover:bg-white hover:bg-opacity-20">Ajuda</button>
              </div>

              <div className="relative">
                <div
                  className="flex items-center space-x-2 cursor-pointer"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  <img src="/api/placeholder/40/40" alt="Profile" className="rounded-full w-8 h-8" />
                  <span className="text-white hidden md:inline">Visitante</span>
                  <RiArrowDownSLine size={16} className="text-white" />
                </div>

                
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* Barra inferior */}
      <div className="bg-gray-800 w-full" style={{ backgroundColor: "#333" }}>
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex space-x-4">
                <button className="text-white p-2 rounded hover:bg-white hover:bg-opacity-20">
                  <RiHome5Line size={20} />
                </button>
                <button className="text-white p-2 rounded hover:bg-white hover:bg-opacity-20">
                  <RiCompassLine size={20} />
                </button>
                <button className="text-white p-2 rounded hover:bg-white hover:bg-opacity-20">
                  <RiGroupLine size={20} />
                </button>
                <button className="text-white p-2 rounded hover:bg-white hover:bg-opacity-20">
                  <RiCalendarLine size={20} />
                </button>
                <button className="text-white p-2 rounded hover:bg-white hover:bg-opacity-20">
                  <RiFileList3Line size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>

  );
}