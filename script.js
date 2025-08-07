// Theme Toggle
const themeToggle = document.getElementById("theme-toggle")
const html = document.documentElement

// Force dark mode
html.classList.add("dark")

themeToggle.addEventListener("click", () => {
  // Create a fun animation instead of theme switching
  createThemeAnimation()
})

function createThemeAnimation() {
  const colors = [
    "var(--neon-blue)",
    "var(--neon-purple)",
    "var(--neon-pink)",
    "var(--neon-green)",
    "var(--neon-yellow)",
  ]
  const randomColor = colors[Math.floor(Math.random() * colors.length)]

  document.documentElement.style.setProperty("--theme-accent", randomColor)

  // Create ripple effect
  const ripple = document.createElement("div")
  ripple.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    background: radial-gradient(circle, ${randomColor}33, transparent);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
    z-index: 9999;
    animation: themeRipple 1s ease-out forwards;
  `

  document.body.appendChild(ripple)

  setTimeout(() => ripple.remove(), 1000)
}

// Add theme ripple animation
const style = document.createElement("style")
style.textContent = `
  @keyframes themeRipple {
    to {
      width: 200vw;
      height: 200vw;
      opacity: 0;
    }
  }
`
document.head.appendChild(style)

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn")
const mobileMenu = document.getElementById("mobile-menu")

mobileMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden")

  // Animate hamburger to X
  const icon = mobileMenuBtn.querySelector("i")
  icon.classList.toggle("fa-bars")
  icon.classList.toggle("fa-times")
})

// Close mobile menu when clicking on a link
const mobileMenuLinks = mobileMenu.querySelectorAll("a")
mobileMenuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden")
    const icon = mobileMenuBtn.querySelector("i")
    icon.classList.add("fa-bars")
    icon.classList.remove("fa-times")
  })
})

// Particles Animation
class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas
    this.ctx = canvas.getContext("2d")
    this.particles = []
    this.mouse = { x: 0, y: 0 }

    this.resize()
    this.init()
    this.animate()

    window.addEventListener("resize", () => this.resize())
    window.addEventListener("mousemove", (e) => {
      this.mouse.x = e.clientX
      this.mouse.y = e.clientY
    })
  }

  resize() {
    this.canvas.width = window.innerWidth
    this.canvas.height = window.innerHeight
  }

  init() {
    const particleCount = Math.min(100, window.innerWidth / 10)

    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2,
        color: this.getRandomColor(),
      })
    }
  }

  getRandomColor() {
    const colors = ["#00f5ff", "#bf00ff", "#ff0080", "#00ff88", "#ffff00"]
    return colors[Math.floor(Math.random() * colors.length)]
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)

    this.particles.forEach((particle, index) => {
      // Update position
      particle.x += particle.vx
      particle.y += particle.vy

      // Mouse interaction
      const dx = this.mouse.x - particle.x
      const dy = this.mouse.y - particle.y
      const distance = Math.sqrt(dx * dx + dy * dy)

      if (distance < 100) {
        const force = (100 - distance) / 100
        particle.vx += dx * force * 0.001
        particle.vy += dy * force * 0.001
      }

      // Boundary check
      if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1
      if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1

      // Draw particle
      this.ctx.save()
      this.ctx.globalAlpha = particle.opacity
      this.ctx.fillStyle = particle.color
      this.ctx.shadowBlur = 10
      this.ctx.shadowColor = particle.color
      this.ctx.beginPath()
      this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
      this.ctx.fill()
      this.ctx.restore()

      // Draw connections
      this.particles.slice(index + 1).forEach((otherParticle) => {
        const dx = particle.x - otherParticle.x
        const dy = this.mouse.y - otherParticle.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < 100) {
          this.ctx.save()
          this.ctx.globalAlpha = ((100 - distance) / 100) * 0.2
          this.ctx.strokeStyle = particle.color
          this.ctx.lineWidth = 0.5
          this.ctx.beginPath()
          this.ctx.moveTo(particle.x, particle.y)
          this.ctx.lineTo(otherParticle.x, otherParticle.y)
          this.ctx.stroke()
          this.ctx.restore()
        }
      })
    })

    requestAnimationFrame(() => this.animate())
  }
}

// Initialize particles
const particlesCanvas = document.getElementById("particles-canvas")
if (particlesCanvas) {
  new ParticleSystem(particlesCanvas)
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("loaded")

      // Animate skill bars
      if (entry.target.classList.contains("skill-category-neon")) {
        const skillBars = entry.target.querySelectorAll(".skill-bar")
        skillBars.forEach((bar, index) => {
          setTimeout(() => {
            const level = bar.getAttribute("data-level")
            bar.style.setProperty("--level", level + "%")
            bar.classList.add("animate")
          }, index * 200)
        })
      }
    }
  })
}, observerOptions)

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(
    ".animate-slide-up, .animate-slide-left, .animate-slide-right, .skill-category-neon, .project-card-neon, .contact-card-neon, .service-card-neon, .testimonial-card-neon",
  )
  animatedElements.forEach((el) => {
    observer.observe(el)
  })
})

// Active navigation link highlighting
function updateActiveNavLink() {
  const sections = document.querySelectorAll("section[id]")
  const navLinks = document.querySelectorAll(".nav-link")

  let current = ""
  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    if (window.pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id")
    }
  })

  navLinks.forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active")
    }
  })
}

window.addEventListener("scroll", updateActiveNavLink)

// Glitch effect on hover
document.querySelectorAll(".glitch-text").forEach((element) => {
  element.addEventListener("mouseenter", () => {
    element.style.animation = "none"
    element.offsetHeight // Trigger reflow
    element.style.animation = "glow 0.1s ease-in-out 10 alternate"
  })
})

// Contact form handling
const contactForm = document.getElementById("contact-form")
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Create success animation
    const formData = new FormData(contactForm)
    const submitBtn = contactForm.querySelector(".form-submit")
    const originalText = submitBtn.innerHTML

    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i><span>Sending...</span>'
    submitBtn.disabled = true

    // Simulate form submission
    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fas fa-check mr-2"></i><span>Message Sent!</span>'
      submitBtn.style.borderColor = "var(--neon-green)"
      submitBtn.style.color = "var(--neon-green)"

      // Reset form
      contactForm.reset()

      setTimeout(() => {
        submitBtn.innerHTML = originalText
        submitBtn.style.borderColor = "var(--neon-green)"
        submitBtn.style.color = "var(--neon-green)"
        submitBtn.disabled = false
      }, 3000)
    }, 2000)
  })
}

// Terminal typing effect
function typeText(element, text, speed = 50) {
  let i = 0
  element.textContent = ""

  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i)
      i++
      setTimeout(type, speed)
    }
  }

  type()
}

// Initialize terminal animations
window.addEventListener("load", () => {
  const typingElements = document.querySelectorAll(
    ".typing-animation, .typing-animation-delay, .typing-animation-delay-2",
  )

  typingElements.forEach((element, index) => {
    const delay = index * 2000
    setTimeout(() => {
      const text = element.textContent
      typeText(element, text, 50)
    }, delay)
  })
})

// Scroll progress indicator
function updateScrollProgress() {
  const scrollTop = window.pageYOffset
  const docHeight = document.body.scrollHeight - window.innerHeight
  const scrollPercent = (scrollTop / docHeight) * 100

  let progressBar = document.querySelector(".scroll-progress")
  if (!progressBar) {
    progressBar = document.createElement("div")
    progressBar.className = "scroll-progress"
    progressBar.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 3px;
      background: linear-gradient(90deg, var(--neon-blue), var(--neon-purple), var(--neon-pink));
      transform-origin: left;
      z-index: 9999;
      box-shadow: 0 0 10px var(--neon-blue);
    `
    document.body.appendChild(progressBar)
  }

  progressBar.style.transform = `scaleX(${scrollPercent / 100})`
}

window.addEventListener("scroll", updateScrollProgress)

// Matrix rain effect (lightweight version)
function createMatrixRain() {
  const matrixContainer = document.querySelector(".matrix-bg")
  if (!matrixContainer) return

  const chars = "01"
  const columns = Math.floor(window.innerWidth / 20)

  for (let i = 0; i < columns; i++) {
    const column = document.createElement("div")
    column.style.cssText = `
      position: absolute;
      left: ${i * 20}px;
      top: -100px;
      color: var(--neon-green);
      font-family: monospace;
      font-size: 14px;
      opacity: 0.3;
      animation: matrix ${Math.random() * 10 + 10}s linear infinite;
      animation-delay: ${Math.random() * 5}s;
    `

    let text = ""
    for (let j = 0; j < 20; j++) {
      text += chars[Math.floor(Math.random() * chars.length)] + "<br>"
    }
    column.innerHTML = text

    matrixContainer.appendChild(column)
  }
}

// Initialize matrix effect
setTimeout(createMatrixRain, 1000)

// Remove custom cursor functionality - keeping it clean and professional

// Enhanced button hover effects
document.querySelectorAll(".btn-neon, .btn-project").forEach((button) => {
  button.addEventListener("mouseenter", () => {
    button.style.transform = "translateY(-2px) scale(1.05)"
  })

  button.addEventListener("mouseleave", () => {
    button.style.transform = "translateY(0) scale(1)"
  })
})

// Add smooth transitions for service cards
document.querySelectorAll(".service-card-neon").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px) scale(1.02)"
  })

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)"
  })
})

// Add testimonial card animations
document.querySelectorAll(".testimonial-card-neon").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-5px)"
  })

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)"
  })
})

console.log(
  `
%c
██╗██████╗ ██████╗  █████╗ ██╗  ██╗██╗███╗   ███╗
██║██╔══██╗██╔══██╗██╔══██╗██║  ██║██║████╗ ████║
██║██████╔╝██████╔╝███████║███████║██║██╔████╔██║
██║██╔══██╗██╔══██╗██╔══██║██╔══██║██║██║╚██╔╝██║
██║██████╔╝██║  ██║██║  ██║██║  ██║██║██║ ╚═╝ ██║
╚═╝╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝╚═╝     ╚═╝

Welcome to my portfolio! 🚀
Built with passion and modern web technologies.
`,
  "color: #00f5ff; font-family: monospace;",
)
