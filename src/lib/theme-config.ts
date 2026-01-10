/**
 * "Maqboolia" Theme Preset
 * Defines the premium color palette and aesthetic configuration for the City School platform.
 */
export const themeConfig = {
    name: "Maqboolia",
    colors: {
        primary: {
            light: "hsl(215 25% 27%)",
            dark: "hsl(215 25% 40%)",
        },
        background: {
            light: "hsl(0 0% 100%)",
            dark: "hsl(222.2 84% 4.9%)",
        },
        accent: {
            gold: "#D4AF37", // Premium educational accent
            emerald: "#10B981", // Success indicators
        }
    },
    animations: {
        transition: { type: "spring", stiffness: 300, damping: 30 },
        hover: { scale: 1.02 },
        tap: { scale: 0.98 }
    },
    borderRadius: "0.75rem",
}
