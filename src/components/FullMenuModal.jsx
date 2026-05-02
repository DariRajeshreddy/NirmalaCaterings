import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, UtensilsCrossed, ChevronRight } from 'lucide-react';
import { fullMenu } from '../data/fullMenu';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const FullMenuModal = ({ isOpen, onClose }) => {
  const [activeCategory, setActiveCategory] = useState(Object.keys(fullMenu)[0]);
  const [selectedItems, setSelectedItems] = useState({}); // { category: { subCategory: [items] } }
  const [guestCount, setGuestCount] = useState('');
  const sidebarRef = useRef(null);

  useEffect(() => {
    if (sidebarRef.current) {
      const activeBtn = sidebarRef.current.querySelector('[data-active="true"]');
      if (activeBtn) {
        activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [activeCategory]);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const categories = Object.keys(fullMenu);
  const currentCategoryData = fullMenu[activeCategory];

  const toggleItem = (category, subCategory, item) => {
    setSelectedItems(prev => {
      const newSelected = { ...prev };
      
      // Ensure category exists
      if (!newSelected[category]) {
        newSelected[category] = {};
      } else {
        newSelected[category] = { ...newSelected[category] };
      }
      
      // Ensure subCategory exists
      if (!newSelected[category][subCategory]) {
        newSelected[category][subCategory] = [];
      } else {
        newSelected[category][subCategory] = [...newSelected[category][subCategory]];
      }

      const items = newSelected[category][subCategory];
      if (items.includes(item)) {
        newSelected[category][subCategory] = items.filter(i => i !== item);
        // Cleanup empty structures
        if (newSelected[category][subCategory].length === 0) {
          delete newSelected[category][subCategory];
          if (Object.keys(newSelected[category]).length === 0) {
            delete newSelected[category];
          }
        }
      } else {
        newSelected[category][subCategory].push(item);
      }
      
      return newSelected;
    });
  };

  const totalSelected = Object.values(selectedItems).reduce((acc, subs) => 
    acc + Object.values(subs).reduce((a, items) => a + items.length, 0), 0
  );

  const generatePdf = (data, title = "Official Menu") => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;
    
    const drawIcon = (x, y) => {
      doc.setDrawColor(212, 175, 55);
      doc.setLineWidth(0.8);
      doc.line(x, y, x, y + 4);
      doc.line(x - 1, y, x - 1, y + 2);
      doc.line(x + 1, y, x + 1, y + 2);
      doc.line(x + 4, y, x + 4, y + 4);
      doc.line(x + 4, y, x + 5, y + 1);
    };

    const addFooter = (pNum) => {
      doc.setFontSize(9);
      doc.setTextColor(180, 180, 180);
      doc.setDrawColor(230, 230, 230);
      doc.line(14, pageHeight - 15, pageWidth - 14, pageHeight - 15);
      doc.text("Nirmala Caterings | Hyderabad | +91 9949914137", 14, pageHeight - 10);
      doc.text(`Page ${pNum}`, pageWidth - 14, pageHeight - 10, { align: 'right' });
    };

    const addHeader = () => {
      doc.setFillColor(212, 175, 55);
      doc.rect(0, 0, pageWidth, 5, 'F');
      drawIcon(pageWidth - 30, 20);
      doc.setFontSize(26);
      doc.setTextColor(45, 45, 45);
      doc.setFont("helvetica", "bold");
      doc.text("NIRMALA CATERINGS", 14, 25);
      doc.setFontSize(9);
      doc.setTextColor(212, 175, 55);
      doc.text(title.toUpperCase(), 14, 31);
      doc.setDrawColor(212, 175, 55);
      doc.setLineWidth(0.5);
      doc.line(14, 35, 80, 35);
    };

    addHeader();
    let currentY = 50;
    let pNum = 1;

    Object.entries(data).forEach(([category, subCategories]) => {
      if (currentY > 230) {
        addFooter(pNum++);
        doc.addPage();
        addHeader();
        currentY = 50;
      }

      doc.setFillColor(250, 245, 230);
      doc.rect(14, currentY - 6, pageWidth - 28, 12, 'F');
      doc.setFontSize(14);
      doc.setTextColor(30, 30, 30);
      doc.setFont("helvetica", "bold");
      doc.text(category.toUpperCase(), 22, currentY + 2);
      doc.setFillColor(212, 175, 55);
      doc.rect(14, currentY - 6, 4, 12, 'F');
      currentY += 15;

      Object.entries(subCategories).forEach(([subCategory, items]) => {
        doc.setFontSize(11);
        doc.setTextColor(100, 100, 100);
        doc.text(`> ${subCategory}`, 14, currentY);
        currentY += 4;

        const tableData = [];
        for (let i = 0; i < items.length; i += 2) {
          tableData.push([`• ${items[i]}`, items[i+1] ? `• ${items[i+1]}` : '']);
        }

        autoTable(doc, {
          startY: currentY,
          body: tableData,
          theme: 'plain',
          styles: { fontSize: 9, cellPadding: 2 },
          columnStyles: { 0: { cellWidth: (pageWidth - 28) / 2 }, 1: { cellWidth: (pageWidth - 28) / 2 } },
          margin: { left: 14, right: 14 },
        });

        currentY = doc.lastAutoTable.finalY + 8;
        if (currentY > 260) {
          addFooter(pNum++);
          doc.addPage();
          addHeader();
          currentY = 50;
        }
      });
      currentY += 5;
    });

    addFooter(pNum);
    doc.save(`${title.replace(/\s+/g, '_')}_Nirmala_Caterings.pdf`);
  };

  const shareViaWhatsapp = async () => {
    // 1. Generate the PDF Blob
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;
    const guestCountText = guestCount ? ` | Total Guests: ${guestCount}` : '';
    
    // Internal PDF generation logic (re-using the same style)
    const drawIcon = (x, y) => {
      doc.setDrawColor(212, 175, 55);
      doc.setLineWidth(0.8);
      doc.line(x, y, x, y + 4); doc.line(x-1, y, x-1, y+2); doc.line(x+1, y, x+1, y+2);
      doc.line(x+4, y, x+4, y+4); doc.line(x+4, y, x+5, y+1);
    };

    const addHeader = (title) => {
      doc.setFillColor(212, 175, 55);
      doc.rect(0, 0, pageWidth, 5, 'F');
      drawIcon(pageWidth - 30, 20);
      doc.setFontSize(26); doc.setTextColor(45, 45, 45); doc.setFont("helvetica", "bold");
      doc.text("NIRMALA CATERINGS", 14, 25);
      doc.setFontSize(9); doc.setTextColor(212, 175, 55);
      doc.text((title + guestCountText).toUpperCase(), 14, 31);
      doc.setDrawColor(212, 175, 55); doc.setLineWidth(0.5); doc.line(14, 35, 80, 35);
    };

    addHeader("My Menu Selection");
    let currentY = 50;

    Object.entries(selectedItems).forEach(([category, subCategories]) => {
      doc.setFillColor(250, 245, 230); doc.rect(14, currentY - 6, pageWidth - 28, 12, 'F');
      doc.setFontSize(14); doc.setTextColor(30, 30, 30); doc.setFont("helvetica", "bold");
      doc.text(category.toUpperCase(), 22, currentY + 2);
      doc.setFillColor(212, 175, 55); doc.rect(14, currentY - 6, 4, 12, 'F');
      currentY += 15;
      Object.entries(subCategories).forEach(([subCategory, items]) => {
        doc.setFontSize(11); doc.setTextColor(100, 100, 100); doc.text(`> ${subCategory}`, 14, currentY);
        currentY += 4;
        const tableData = [];
        for (let i = 0; i < items.length; i += 2) {
          tableData.push([`• ${items[i]}`, items[i+1] ? `• ${items[i+1]}` : '']);
        }
        autoTable(doc, { startY: currentY, body: tableData, theme: 'plain', styles: { fontSize: 9, cellPadding: 2 } });
        currentY = doc.lastAutoTable.finalY + 8;
      });
    });

    const pdfBlob = doc.output('blob');
    const pdfFile = new File([pdfBlob], "Nirmala_Catering_Selection.pdf", { type: "application/pdf" });

    // 2. Build Text Message
    let textMessage = `Event Menu Inquiry - Nirmala Caterings\n\nI have selected items for my event${guestCount ? ` (${guestCount} members)` : ''}. Please find the attached PDF list.`;

    // 3. Try Modern Web Share (Works on most mobiles)
    if (navigator.canShare && navigator.canShare({ files: [pdfFile] })) {
      try {
        await navigator.share({
          files: [pdfFile],
          title: 'Nirmala Catering Menu Selection',
          text: textMessage,
        });
        return; // Success
      } catch (err) {
        console.error("Share failed", err);
      }
    }

    // 4. Fallback (Desktop or Older Mobiles)
    generatePdf(selectedItems, "My Event Menu Selection"); // Download manually
    const encodedMessage = encodeURIComponent(textMessage + "\n\n(The PDF has been downloaded to your device. Please attach it to this message.)");
    window.open(`https://wa.me/919949914137?text=${encodedMessage}`, '_blank');
  };

  const WhatsappIcon = () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[99999] flex items-center justify-center p-2 sm:p-6 md:p-10">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-stone-950/80 backdrop-blur-sm" />

        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="relative w-full max-w-7xl max-h-full bg-stone-50 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-stone-200"
        >
          {/* Sidebar */}
          <div className="w-full md:w-64 lg:w-72 bg-stone-100 border-r border-stone-200 flex flex-col h-auto md:h-full">
            <div className="hidden md:flex p-6 items-center gap-3 border-b border-stone-200 bg-white">
              <UtensilsCrossed className="w-6 h-6 text-primary-600" />
              <h2 className="text-xl font-black text-stone-900">Menu</h2>
            </div>

            <div ref={sidebarRef} className="p-3 md:p-4 flex flex-row md:flex-col gap-2 overflow-x-auto no-scrollbar">
              {categories.map((category) => (
                <button
                  key={category}
                  data-active={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`relative flex items-center justify-between px-4 py-2.5 rounded-xl text-left whitespace-nowrap transition-all ${
                    activeCategory === category ? 'text-white' : 'bg-white md:bg-transparent text-stone-500 font-bold'
                  }`}
                >
                  {activeCategory === category && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-primary-600 rounded-xl shadow-lg"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10 text-xs md:text-sm uppercase tracking-wider">{category}</span>
                </button>
              ))}
            </div>

            <div className="mt-auto p-4 space-y-2 hidden md:block">
              <button onClick={() => generatePdf(fullMenu, "Full Menu")} className="w-full py-3 bg-stone-800 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-stone-900">
                <Download className="w-4 h-4" /> FULL MENU PDF
              </button>
            </div>
          </div>

          {/* Main */}
          <div className="flex-1 bg-white flex flex-col h-[75vh] md:h-[85vh]">
            <div className="flex items-center justify-between p-4 md:p-6 border-b border-stone-100">
              <div className="flex items-center gap-3">
                <div className="md:hidden">
                   <UtensilsCrossed className="w-5 h-5 text-primary-600" />
                </div>
                <h3 className="text-xl md:text-2xl font-black text-stone-900">{activeCategory}</h3>
              </div>
              <div className="flex items-center gap-2">
                {/* Animated Mobile Full Menu Download (Only visible when items are selected) */}
                {totalSelected > 0 && (
                  <button 
                    onClick={() => generatePdf(fullMenu, "Full Menu")} 
                    className="md:hidden p-2.5 bg-stone-900 text-primary-400 rounded-full shadow-lg active:scale-95 transition-transform"
                    title="Download Full Menu"
                  >
                    <motion.div
                      animate={{ 
                        y: [0, 2, 0],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.5,
                        ease: "easeInOut"
                      }}
                    >
                      <Download className="w-5 h-5" />
                    </motion.div>
                  </button>
                )}
                <button onClick={onClose} className="p-2.5 bg-stone-100 rounded-full"><X className="w-5 h-5" /></button>
              </div>
            </div>

            <motion.div 
              key={activeCategory}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(currentCategoryData).map(([sub, items]) => (
                  <div key={sub} className="bg-stone-50 p-5 rounded-2xl border border-stone-100">
                    <h4 className="text-sm font-black text-primary-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-500" /> {sub}
                    </h4>
                    <div className="space-y-3">
                      {items.map(item => (
                        <label key={item} className="flex items-center gap-3 group cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={selectedItems[activeCategory]?.[sub]?.includes(item) || false}
                            onChange={() => toggleItem(activeCategory, sub, item)}
                            className="w-5 h-5 rounded border-stone-300 text-primary-600 focus:ring-primary-500"
                          />
                          <span className={`text-sm font-semibold transition-colors ${selectedItems[activeCategory]?.[sub]?.includes(item) ? 'text-stone-900' : 'text-stone-500 group-hover:text-stone-700'}`}>
                            {item}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Simplified Selection Bar */}
            {totalSelected > 0 && (
              <motion.div 
                initial={{ y: 100 }} 
                animate={{ y: 0 }} 
                className="mt-auto bg-stone-900 border-t border-white/10 px-4 py-4 md:px-8 md:py-5 flex items-center justify-between gap-4 z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.3)]"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-primary-600 text-white w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-black text-sm md:text-base shadow-lg shadow-primary-600/20">
                    {totalSelected}
                  </div>
                  <div className="hidden lg:block h-8 w-[1px] bg-white/20 mx-2" />
                  <div className="flex items-center gap-2 bg-white/10 rounded-lg px-2 py-1 border border-white/10">
                    <span className="text-[10px] text-stone-400 font-bold uppercase hidden sm:inline">Members:</span>
                    <input 
                      type="number" 
                      placeholder="Guests"
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      className="bg-transparent text-white font-bold text-xs w-16 md:w-20 outline-none placeholder:text-stone-600 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                  </div>
                </div>

                <div className="flex gap-2 flex-1 md:flex-none justify-end">
                  <button 
                    onClick={() => generatePdf(selectedItems, "Selected Menu")} 
                    className="px-4 py-2.5 md:px-6 md:py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold text-[10px] md:text-xs flex items-center gap-2 transition-all active:scale-95 border border-white/10"
                  >
                    <Download className="w-3.5 h-3.5 md:w-4 md:h-4" /> <span className="hidden sm:inline">DOWNLOAD</span> PDF
                  </button>
                  <button 
                    onClick={shareViaWhatsapp} 
                    className="px-4 py-2.5 md:px-6 md:py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl font-bold text-[10px] md:text-xs flex items-center gap-2 shadow-lg shadow-green-500/20 transition-all active:scale-95"
                  >
                    <WhatsappIcon /> SHARE <span className="hidden sm:inline">WITH CHEF</span>
                  </button>
                </div>
              </motion.div>
            )}
            
            {/* Mobile Footer (No Selection) */}
            {totalSelected === 0 && (
              <div className="md:hidden p-4 grid grid-cols-1 gap-2 border-t bg-stone-50 mt-auto">
                 <button onClick={() => generatePdf(fullMenu, "Full Menu")} className="w-full py-4 bg-stone-900 text-primary-400 rounded-2xl font-black text-sm flex items-center justify-center gap-2">
                    <Download className="w-5 h-5" /> DOWNLOAD FULL MENU PDF
                 </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default FullMenuModal;

