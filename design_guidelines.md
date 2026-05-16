{
  "brand": {
    "name": "Nova iPhone Store",
    "attributes": [
      "premium",
      "tecnológica",
      "minimalista poderosa",
      "confiable",
      "cinemática",
      "fintech-grade"
    ],
    "voice": {
      "language": "es-AR",
      "tone": ["directo", "aspiracional", "confiable"],
      "microcopy_examples": {
        "cta_primary": "Ver catálogo",
        "cta_secondary": "Consultá por WhatsApp",
        "trust": "Equipos verificados. Garantía incluida.",
        "availability": "Stock actualizado hoy",
        "financing": "Pagá en cuotas. Sin vueltas."
      }
    }
  },

  "design_personality": {
    "style_fusion": [
      "Apple product launch (storytelling + tipografía limpia)",
      "Tesla configurator (minimal drama + foco en producto)",
      "Premium fintech (glass panels + confianza + microinteracciones)"
    ],
    "layout_principles": {
      "reading_flow": "F-pattern, alineación izquierda, mucho aire",
      "density": "baja densidad (2–3x más spacing de lo normal)",
      "composition": "hero split (texto + 3D), bento grids, secciones con pin/scroll"
    }
  },

  "gradient_restriction_rule": {
    "prohibited": [
      "blue-500 to purple-600",
      "purple-500 to pink-500",
      "green-500 to blue-500",
      "red to pink",
      "cualquier gradiente oscuro/saturado que reduzca legibilidad"
    ],
    "limits": {
      "max_viewport_coverage": "20%",
      "no_text_heavy_areas": true,
      "no_small_elements_under_100px": true,
      "no_stacked_gradients": true
    },
    "allowed_usage": [
      "backgrounds decorativos de sección (no en cards)",
      "overlay suave en hero",
      "acentos grandes (glow detrás del iPhone 3D)"
    ],
    "enforcement": "Si el gradiente afecta lectura o supera 20% del viewport => usar sólido."
  },

  "color_system": {
    "notes": "Dark-only. Base grafito/negro profundo + vidrio (alpha) + acentos eléctricos controlados. Violeta solo como halo suave (no gradientes saturados).",
    "css_variables_hsl": {
      "root_dark": {
        "--background": "222 22% 6%",
        "--foreground": "210 20% 98%",

        "--card": "222 22% 8%",
        "--card-foreground": "210 20% 98%",

        "--popover": "222 22% 8%",
        "--popover-foreground": "210 20% 98%",

        "--primary": "210 20% 98%",
        "--primary-foreground": "222 22% 8%",

        "--secondary": "220 18% 14%",
        "--secondary-foreground": "210 20% 98%",

        "--muted": "220 18% 14%",
        "--muted-foreground": "215 16% 72%",

        "--accent": "220 18% 14%",
        "--accent-foreground": "210 20% 98%",

        "--destructive": "0 72% 52%",
        "--destructive-foreground": "210 20% 98%",

        "--border": "220 18% 18%",
        "--input": "220 18% 18%",
        "--ring": "204 100% 62%",

        "--radius": "14px",

        "--brand-electric": "204 100% 62%",
        "--brand-violet-soft": "268 92% 74%",
        "--brand-silver": "210 10% 78%",
        "--brand-graphite": "222 22% 10%",

        "--glass-bg": "222 22% 10%",
        "--glass-border": "210 20% 98%",
        "--glass-highlight": "210 20% 98%",

        "--success": "152 62% 46%",
        "--warning": "38 92% 56%",
        "--info": "204 100% 62%"
      }
    },
    "hex_palette": {
      "bg_0": "#07090D",
      "bg_1": "#0B0F16",
      "surface_0": "#0F1623",
      "surface_1": "#121B2B",
      "stroke": "rgba(255,255,255,0.10)",
      "stroke_strong": "rgba(255,255,255,0.16)",
      "text": "#F5F7FB",
      "text_muted": "rgba(245,247,251,0.72)",
      "electric_blue": "#4DB3FF",
      "violet_soft": "#C7A6FF",
      "silver": "#C9D0DA"
    },
    "usage": {
      "background": "bg_0/bg_1 con ruido sutil",
      "cards": "glass (alpha) sobre bg_1",
      "primary_actions": "electric_blue (glow controlado)",
      "secondary_actions": "silver/white con borde",
      "violet": "solo halos/reflects (no bloques grandes)"
    }
  },

  "typography": {
    "font_pairing": {
      "display": {
        "name": "Space Grotesk",
        "fallback": "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        "google_fonts": "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap"
      },
      "body": {
        "name": "Inter",
        "fallback": "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        "google_fonts": "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
      },
      "mono": {
        "name": "IBM Plex Mono",
        "google_fonts": "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap"
      }
    },
    "scale_tailwind": {
      "h1": "text-4xl sm:text-5xl lg:text-6xl tracking-tight",
      "h2": "text-base md:text-lg text-muted-foreground",
      "section_title": "text-2xl sm:text-3xl font-semibold tracking-tight",
      "body": "text-sm sm:text-base leading-relaxed",
      "small": "text-xs sm:text-sm"
    },
    "rules": [
      "No usar todo mayúsculas en párrafos; solo en badges/labels.",
      "Usar tracking-tight en títulos para look Apple.",
      "Números (precios/specs) en Inter 600 o IBM Plex Mono para precisión."
    ]
  },

  "spacing_and_grid": {
    "container": {
      "max_width": "max-w-6xl (desktop), max-w-7xl para secciones hero/catálogo",
      "padding": "px-4 sm:px-6 lg:px-8"
    },
    "section_spacing": {
      "default": "py-16 sm:py-20 lg:py-28",
      "hero": "pt-24 sm:pt-28 lg:pt-32 pb-16",
      "dense": "py-12"
    },
    "grid_patterns": {
      "bento": "grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6",
      "catalog": "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6",
      "product": "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
    }
  },

  "glassmorphism_spec": {
    "card_class_recipe": {
      "base": "rounded-[var(--radius)] border border-white/10 bg-white/[0.06] backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.45)]",
      "highlight": "before:content-[''] before:absolute before:inset-0 before:rounded-[var(--radius)] before:bg-[radial-gradient(1200px_circle_at_20%_0%,rgba(255,255,255,0.10),transparent_40%)] before:pointer-events-none",
      "inner_stroke": "ring-1 ring-white/5",
      "notes": "Aplicar relative overflow-hidden para el highlight pseudo-element."
    },
    "hover_3d": {
      "tilt": "usar transform-gpu + perspective via wrapper; rotación max 6deg",
      "hover": "hover:shadow-[0_18px_60px_rgba(0,0,0,0.55)]",
      "no_transition_all": "transicionar solo shadow/opacity/background-color"
    }
  },

  "components": {
    "component_path": {
      "buttons": "/app/frontend/src/components/ui/button.jsx",
      "cards": "/app/frontend/src/components/ui/card.jsx",
      "badges": "/app/frontend/src/components/ui/badge.jsx",
      "accordion_faq": "/app/frontend/src/components/ui/accordion.jsx",
      "table_comparator": "/app/frontend/src/components/ui/table.jsx",
      "tabs_specs": "/app/frontend/src/components/ui/tabs.jsx",
      "dialog_gallery": "/app/frontend/src/components/ui/dialog.jsx",
      "drawer_filters_mobile": "/app/frontend/src/components/ui/drawer.jsx",
      "sheet_mobile_menu": "/app/frontend/src/components/ui/sheet.jsx",
      "select_filters": "/app/frontend/src/components/ui/select.jsx",
      "slider_price": "/app/frontend/src/components/ui/slider.jsx",
      "input_search": "/app/frontend/src/components/ui/input.jsx",
      "pagination": "/app/frontend/src/components/ui/pagination.jsx",
      "sonner_toasts": "/app/frontend/src/components/ui/sonner.jsx"
    },
    "button_variants": {
      "primary": {
        "style": "Professional/Tech premium",
        "classes": "rounded-xl bg-[hsl(var(--brand-electric))] text-black hover:bg-[hsl(var(--brand-electric))]/90 focus-visible:ring-2 focus-visible:ring-[hsl(var(--brand-electric))] focus-visible:ring-offset-0",
        "micro": "hover:shadow-[0_0_0_1px_rgba(255,255,255,0.10),0_18px_60px_rgba(77,179,255,0.18)]"
      },
      "secondary": {
        "classes": "rounded-xl border border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.10]",
        "micro": "hover:shadow-[0_18px_60px_rgba(0,0,0,0.45)]"
      },
      "ghost": {
        "classes": "rounded-xl text-white/90 hover:bg-white/[0.06]"
      }
    },
    "badge_variants": {
      "verified": "bg-emerald-400/10 text-emerald-200 border border-emerald-300/20",
      "stock": "bg-sky-400/10 text-sky-200 border border-sky-300/20",
      "warranty": "bg-violet-400/10 text-violet-200 border border-violet-300/20",
      "used": "bg-white/10 text-white/80 border border-white/15"
    }
  },

  "motion_system": {
    "tokens": {
      "ease_out": "[0.16, 1, 0.3, 1]",
      "ease_in_out": "[0.65, 0, 0.35, 1]",
      "dur_fast": 0.18,
      "dur_base": 0.32,
      "dur_slow": 0.6
    },
    "framer_variants": {
      "fadeUp": {
        "initial": {"opacity": 0, "y": 14},
        "animate": {"opacity": 1, "y": 0},
        "transition": {"duration": 0.6, "ease": "easeOut"}
      },
      "stagger": {
        "animate": {"transition": {"staggerChildren": 0.08, "delayChildren": 0.08}}
      },
      "glassHover": {
        "whileHover": {"y": -2},
        "transition": {"duration": 0.18, "ease": "easeOut"}
      }
    },
    "scroll": {
      "library": "gsap + ScrollTrigger",
      "principles": [
        "Pin secciones clave (exploded view) con scrub suave",
        "Evitar animaciones simultáneas pesadas en mobile",
        "Respetar prefers-reduced-motion"
      ]
    }
  },

  "3d_hero_r3f": {
    "stack": {
      "libraries": ["@react-three/fiber", "@react-three/drei", "three"],
      "install": "yarn add three @react-three/fiber @react-three/drei"
    },
    "lighting_setup": {
      "goal": "look Apple keynote: metal limpio + vidrio con highlights controlados",
      "recipe": [
        "<Environment preset='city' /> o HDRI suave",
        "Key light: spotLight intensity 1.2 angle 0.35 penumbra 0.6 position [3,4,3]",
        "Fill: rectAreaLight (via drei Lightformer) suave desde izquierda",
        "Rim: spotLight azul muy leve detrás para edge highlight",
        "Bloom opcional MUY sutil (postprocessing) solo desktop"
      ]
    },
    "materials": {
      "aluminum": "MeshPhysicalMaterial: metalness 1, roughness 0.25, clearcoat 0.6, clearcoatRoughness 0.25",
      "glass": "MeshPhysicalMaterial: transmission 1, thickness 0.6, roughness 0.05, ior 1.5",
      "screen": "emissive leve + texture; evitar brillo excesivo"
    },
    "camera_framing": {
      "desktop": "iPhone a la derecha, 55–60% ancho; texto a la izquierda",
      "mobile": "3D debajo del texto, altura max 280–340px; nunca superponer headline/CTA"
    },
    "idle_motion": {
      "choreo": [
        "rotación Y: -0.12..0.12 rad (seno) en 6–8s",
        "micro bob en Y: 6px equivalente",
        "glow halo pulsante 6–10% opacity"
      ]
    },
    "mobile_fallback": {
      "strategy": [
        "Detectar low-end: prefers-reduced-motion OR deviceMemory <= 4 OR small screens",
        "Fallback a imagen hero (webp) + glow CSS",
        "Mantener partículas desactivables"
      ]
    }
  },

  "scroll_exploded_view": {
    "section_behavior": {
      "pin": true,
      "duration": "~220vh",
      "scrub": 0.6,
      "layout": "texto fijo a la izquierda (desktop), layers animadas a la derecha"
    },
    "layers": [
      {"id": "pantalla", "label": "Pantalla", "motion": "sale hacia adelante (z+) + leve glow"},
      {"id": "camara", "label": "Cámara", "motion": "sube (y+) y rota 6deg"},
      {"id": "bateria", "label": "Batería", "motion": "baja (y-) + fade-in"},
      {"id": "marco", "label": "Marco", "motion": "se abre lateral (x±)"},
      {"id": "sistema", "label": "Sistema", "motion": "overlay UI lines + labels"}
    ],
    "gsap_timeline_pseudocode": "timeline: 0-0.2 intro fade; 0.2-0.45 pantalla z+; 0.45-0.6 camara y+ rot; 0.6-0.75 bateria y-; 0.75-0.9 marco x split; 0.9-1.0 reassemble + CTA"
  },

  "page_blueprints": {
    "home": {
      "sections": [
        "Hero 3D + microcards flotantes",
        "Stats counters",
        "Scroll exploded view",
        "Beneficios (bento glass cards)",
        "Destacados (teaser catálogo)",
        "Comparador preview",
        "Financiación teaser",
        "Garantía/Confianza",
        "Video/Reel",
        "Testimonios",
        "FAQ",
        "Contacto CTA"
      ]
    },
    "catalogo": {
      "filters": {
        "desktop": "sidebar sticky glass",
        "mobile": "Drawer con filtros + chips activos",
        "controls": ["Select modelo", "Select capacidad", "Select estado", "Select color", "Slider precio", "Switch disponibilidad", "Input buscador"]
      },
      "product_card_anatomy": [
        "imagen 4:5",
        "badge estado (Nuevo/Usado Seleccionado)",
        "modelo + capacidad",
        "precio grande",
        "mini specs (batería/condición) en muted",
        "CTA: Ver detalle + WhatsApp"
      ]
    },
    "producto_slug": {
      "layout": [
        "galería izquierda (Carousel + Dialog zoom)",
        "panel compra derecha (glass) con precio, estado, stock, CTA WhatsApp deep link",
        "Tabs: Especificaciones / Condición / Garantía",
        "FAQ acordeón",
        "Relacionados"
      ]
    },
    "comparador": {
      "table": {
        "component": "shadcn Table",
        "style": "glass container + sticky first column on desktop",
        "mobile": "Tabs por modelo o horizontal ScrollArea"
      }
    }
  },

  "header_footer_fab": {
    "header": {
      "behavior": "sticky top-0; transparente al inicio; al scrollear => bg-black/40 + backdrop-blur-xl + border-white/10",
      "mobile_menu": "Sheet",
      "data_testids": {
        "nav": "site-header",
        "menu_button": "mobile-menu-open-button",
        "cta_whatsapp": "header-whatsapp-button"
      }
    },
    "whatsapp_fab": {
      "position": "fixed bottom-5 right-5",
      "style": "glass circle + WA green icon (lucide) + subtle pulse",
      "data_testid": "whatsapp-floating-button",
      "deeplink": "https://wa.me/<NUMERO>?text=<ENCODED>"
    },
    "footer": {
      "style": "minimal, border-top white/10, links muted",
      "data_testid": "site-footer"
    }
  },

  "images": {
    "image_urls": [
      {
        "category": "product_placeholder",
        "description": "Fallback para cards si no hay imagen del backend (oscuro premium)",
        "url": "https://images.unsplash.com/photo-1592832122594-c0c6bad718b1?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85"
      },
      {
        "category": "product_placeholder_alt",
        "description": "Segundo fallback (variación de ángulo)",
        "url": "https://images.unsplash.com/photo-1603791239531-1dda55e194a6?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85"
      },
      {
        "category": "trust_section_background_optional",
        "description": "Imagen ambiente retail (usar con overlay oscuro fuerte para no competir con texto)",
        "url": "https://images.unsplash.com/photo-1593160688806-4a3604ef4cbd?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85"
      }
    ]
  },

  "accessibility": {
    "contrast": "Texto principal >= 4.5:1 sobre fondos oscuros; usar text-white/90 y muted text-white/70.",
    "focus": "focus-visible:ring-2 ring-electric + outline-none",
    "tap_targets": "min-h-[44px] min-w-[44px]",
    "reduced_motion": "Respetar prefers-reduced-motion: desactivar parallax/3D idle/particles y usar fades simples."
  },

  "testing": {
    "data_testid_rule": "Todo elemento interactivo o info clave debe tener data-testid en kebab-case.",
    "examples": [
      "data-testid='hero-primary-cta-button'",
      "data-testid='catalog-search-input'",
      "data-testid='catalog-filter-drawer-open-button'",
      "data-testid='product-whatsapp-button'",
      "data-testid='comparator-add-model-button'"
    ]
  },

  "instructions_to_main_agent": [
    "Actualizar /app/frontend/src/index.css para que :root use el sistema dark como base (sin toggle).",
    "Eliminar estilos default de CRA en App.css (no centrar contenedor).",
    "Implementar layout con Tailwind + shadcn; evitar HTML dropdowns/toasts; usar componentes en /components/ui.",
    "Hero 3D: usar R3F + drei; mobile fallback a imagen; nunca superponer 3D sobre headline/CTA.",
    "Scroll exploded view: GSAP ScrollTrigger con pin + scrub; animar layers con transforms GPU.",
    "Agregar WhatsApp deep links con mensaje por producto (modelo + precio + estado).",
    "Agregar partículas sutiles (opcional) solo desktop o con toggle por performance.",
    "Asegurar data-testid en CTAs, inputs, filtros, cards, tablas, FAQ, nav y FAB."
  ]
}

---

<General UI UX Design Guidelines>  
    - You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms
    - You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text
   - NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json

 **GRADIENT RESTRICTION RULE**
NEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc
NEVER use dark gradients for logo, testimonial, footer etc
NEVER let gradients cover more than 20% of the viewport.
NEVER apply gradients to text-heavy content or reading areas.
NEVER use gradients on small UI elements (<100px width).
NEVER stack multiple gradient layers in the same viewport.

**ENFORCEMENT RULE:**
    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors

**How and where to use:**
   • Section backgrounds (not content backgrounds)
   • Hero section header content. Eg: dark to light to dark color
   • Decorative overlays and accent elements only
   • Hero section with 2-3 mild color
   • Gradients creation can be done for any angle say horizontal, vertical or diagonal

- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**

</Font Guidelines>

- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead. 
   
- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.

- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.
   
- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly
    Eg: - if it implies playful/energetic, choose a colorful scheme
           - if it implies monochrome/minimal, choose a black–white/neutral scheme

**Component Reuse:**
	- Prioritize using pre-existing components from src/components/ui when applicable
	- Create new components that match the style and conventions of existing components when needed
	- Examine existing components to understand the project's component patterns before creating new ones

**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component

**Best Practices:**
	- Use Shadcn/UI as the primary component library for consistency and accessibility
	- Import path: ./components/[component-name]

**Export Conventions:**
	- Components MUST use named exports (export const ComponentName = ...)
	- Pages MUST use default exports (export default function PageName() {...})

**Toasts:**
  - Use `sonner` for toasts"
  - Sonner component are located in `/app/src/components/ui/sonner.tsx`

Use 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals.
</General UI UX Design Guidelines>
