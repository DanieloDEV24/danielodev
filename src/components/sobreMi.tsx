import { useState } from "react"
import { motion, MotionConfig, type Variants } from "motion/react"

/**
 * subida
 * Variante de entrada desde abajo con fundido (título y cards).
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

/**
 * SobreMi
 * Sección "Sobre mí". Al hacer scroll hasta ella, los elementos entran de
 * forma escalonada (título → card dev → card docente).
 * Las cards suben rectas; cuando terminan de subir se les añade la clase
 * "inclinada", y el CSS solo aplica la rotación si width <= 900px.
 * viewport.once evita que se repita la animación al volver a subir.
 * MotionConfig respeta la preferencia "reducir movimiento" del sistema.
 */
export const SobreMi = () => {
    // Se dispara cuando el 30% del elemento es visible, solo una vez
    const viewport = { once: true, amount: 0.3 }

    // Indica qué cards ya han llegado a su sitio
    const [asentadas, setAsentadas] = useState({ dev: false, docente: false })

    return (
        <MotionConfig reducedMotion="user">
            <section className="sobreMi" id="sobreMi">
                {/* Título: entra desde abajo con fundido */}
                <motion.h2 variants={subida} custom={0.1} initial="oculto" whileInView="visible" viewport={viewport}>
                    SOBRE <span>MÍ.</span>
                </motion.h2>

                <div className="cards">
                    {/* Card desarrollo: sube recta y, al llegar, recibe la clase "inclinada" */}
                    <motion.div
                        className={`card-dev ${asentadas.dev ? "inclinada" : ""}`}
                        variants={subida}
                        custom={0.3}
                        initial="oculto"
                        whileInView="visible"
                        viewport={viewport}
                        onAnimationComplete={(def) => def === "visible" && setAsentadas(a => ({ ...a, dev: true }))}
                    >
                        <small>Ayuntamiento de Fuente de Piedra | Freelancer. </small>
                        <h3>DESARROLLO WEB DE PRINCIPIO A FIN.</h3>
                        <p>En el Ayuntamiento de Fuente de Piedra desarrollé Reservalo, la plataforma de reservas de instalaciones y actividades municipales, con panel de gestión, control de franjas horarias y solapamientos, y notificaciones por email con PDF adjunto. También mejoré la web de turismo. Hoy trabajo como freelance: diseño webs para los negocios y empresas de la zona.</p>
                    </motion.div>

                    {/* Card docente: entra un poco después y también se inclina al llegar */}
                    <motion.div
                        className={`card-docente ${asentadas.docente ? "inclinada" : ""}`}
                        variants={subida}
                        custom={0.5}
                        initial="oculto"
                        whileInView="visible"
                        viewport={viewport}
                        onAnimationComplete={(def) => def === "visible" && setAsentadas(a => ({ ...a, docente: true }))}
                    >
                        <small>Grupo Dabo Consulting. </small>
                        <h3>ENSEÑO A CONSTRUIR LA WEB.</h3>
                        <p>Como tutor e-learning en Grupo Dabo Consulting tutoricé dos cursos online a la vez en Moodle, con seguimiento personalizado del progreso, corrección de ejercicios y soporte técnico a los alumnos. Antes, formé en persona en informática a empleados y usuarios del municipio.</p>
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    )
}