import { useState } from "react"
import { motion, MotionConfig, type Variants } from "motion/react"

/**
 * subida
 * Variante de entrada desde abajo con fundido (título y bloques).
 * @param retraso Segundos de espera antes de empezar (se pasa con la prop `custom`)
 */
const subida: Variants = {
    oculto: { opacity: 0, y: 30 },
    visible: (retraso: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: retraso },
    }),
}

// Se dispara cuando el 20% del elemento es visible, solo una vez
const viewport = { once: true, amount: 0.2 }

/**
 * categorias
 * Bloques de herramientas. `corto` es el texto de la pestaña en móvil
 * y `retraso` escalona la entrada de cada bloque (frontend → backend → otras).
 */
const categorias = [
    {
        titulo: 'FRONTEND.',
        corto: 'Frontend',
        retraso: 0.3,
        stacks: ['JQuery', 'JavaScript', 'TypeScript', 'React', 'Bootstrap', 'Tailwind', 'HTML5', 'CSS3'],
    },
    {
        titulo: 'BACKEND.',
        corto: 'Backend',
        retraso: 0.45,
        stacks: ['Php', 'CodeIgniter4', 'MySQL', 'Java'],
    },
    {
        titulo: 'OTRAS HERRAMIENTAS.',
        corto: 'Otras',
        retraso: 0.6,
        stacks: ['Git', 'GitHub', 'VS Code', 'Linux', 'Claude', 'Vite'],
    },
]

/**
 * Herramientas
 * Sección de herramientas. Al hacer scroll hasta ella, el título y cada
 * bloque entran de forma escalonada y se quedan quietos.
 * En móvil (≤ 600px) un selector de pestañas alterna entre los tres bloques
 * (el CSS oculta el selector y muestra todos los bloques en el resto de tamaños).
 * MotionConfig respeta la preferencia "reducir movimiento" del sistema.
 */
export const Herramientas = () => {
    // Posición de la categoría visible en móvil (en escritorio y tablet se ven todas)
    const [activa, setActiva] = useState(0)

    return (
        <MotionConfig reducedMotion="user">
            <section className="herramientas" id="herramientas">
                {/* Título: entra desde abajo con fundido */}
                <motion.h2 variants={subida} custom={0.1} initial="oculto" whileInView="visible" viewport={viewport}>
                    HERRAMIEN<span>TAS.</span>
                </motion.h2>

                {/* Selector de pestañas: solo visible en móvil (lo muestra el CSS) */}
                <motion.div
                    className="tabs-herramientas"
                    role="group"
                    aria-label="Categorías de herramientas"
                    variants={subida}
                    custom={0.2}
                    initial="oculto"
                    whileInView="visible"
                    viewport={viewport}
                >
                    {categorias.map((categoria, i) => (
                        <button
                            key={categoria.corto}
                            type="button"
                            className={i === activa ? 'on' : undefined} // la pestaña activa se rellena de turquesa
                            aria-pressed={i === activa}
                            onClick={() => setActiva(i)}
                        >
                            {categoria.corto}
                        </button>
                    ))}
                </motion.div>

                <ul className="contenedor-herramientas">
                    {categorias.map((categoria, i) => (
                        <motion.li
                            key={categoria.corto}
                            className={i === activa ? 'on' : undefined} // en móvil solo se ve la activa
                            variants={subida}
                            custom={categoria.retraso}
                            initial="oculto"
                            whileInView="visible"
                            viewport={viewport}
                        >
                            <small>{categoria.titulo}</small>
                            <div className="stacks-herramientas">
                                {categoria.stacks.map((stack, j) => (
                                    // --i: posición del chip, para que aparezcan escalonados al cambiar de pestaña
                                    <span key={stack} style={{ '--i': j } as React.CSSProperties}>{stack}</span>
                                ))}
                            </div>
                        </motion.li>
                    ))}
                </ul>
            </section>
        </MotionConfig>
    )
}