import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  category?: string;
}

const womensSizes = [
  { size: "XS", chest: "31–32\"", waist: "24–25\"", hips: "34–35\"" },
  { size: "S",  chest: "33–34\"", waist: "26–27\"", hips: "36–37\"" },
  { size: "M",  chest: "35–36\"", waist: "28–29\"", hips: "38–39\"" },
  { size: "L",  chest: "37–39\"", waist: "30–32\"", hips: "40–42\"" },
  { size: "XL", chest: "40–42\"", waist: "33–35\"", hips: "43–45\"" },
];

const mensSizes = [
  { size: "S",   chest: "35–37\"", waist: "29–31\"", hips: "35–37\"" },
  { size: "M",   chest: "38–40\"", waist: "32–34\"", hips: "38–40\"" },
  { size: "L",   chest: "41–43\"", waist: "35–37\"", hips: "41–43\"" },
  { size: "XL",  chest: "44–46\"", waist: "38–40\"", hips: "44–46\"" },
  { size: "XXL", chest: "47–49\"", waist: "41–43\"", hips: "47–49\"" },
];

export function SizeGuideModal({ isOpen, onClose, category }: SizeGuideModalProps) {
  const isMen = category === "Men";
  const sizes = isMen ? mensSizes : womensSizes;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[80]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
            <motion.div
              className="bg-background w-full max-w-lg rounded-none border border-border shadow-2xl"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <h2 className="text-lg font-medium uppercase tracking-widest">Size Guide</h2>
                <button
                  onClick={onClose}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="btn-close-size-guide"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6">
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  All measurements are in inches. We recommend measuring yourself and comparing to the chart below for the best fit.
                </p>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 pr-4 text-xs uppercase tracking-widest font-medium text-muted-foreground">Size</th>
                        <th className="text-left py-3 pr-4 text-xs uppercase tracking-widest font-medium text-muted-foreground">Chest</th>
                        <th className="text-left py-3 pr-4 text-xs uppercase tracking-widest font-medium text-muted-foreground">Waist</th>
                        <th className="text-left py-3 text-xs uppercase tracking-widest font-medium text-muted-foreground">Hips</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sizes.map((row, i) => (
                        <tr
                          key={row.size}
                          className={i % 2 === 0 ? "bg-secondary/40" : ""}
                        >
                          <td className="py-3 pr-4 font-medium">{row.size}</td>
                          <td className="py-3 pr-4 text-muted-foreground">{row.chest}</td>
                          <td className="py-3 pr-4 text-muted-foreground">{row.waist}</td>
                          <td className="py-3 text-muted-foreground">{row.hips}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">How to measure:</strong> Use a soft measuring tape. Chest — measure around the fullest part. Waist — measure around your natural waistline. Hips — measure around the fullest part of your hips.
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 pb-6">
                <button
                  onClick={onClose}
                  className="w-full border border-border py-3 text-sm uppercase tracking-widest font-medium hover:bg-secondary transition-colors"
                  data-testid="btn-size-guide-done"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
