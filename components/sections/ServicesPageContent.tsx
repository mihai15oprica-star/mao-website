'use client'

import { motion } from 'framer-motion'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import SectionTitle from '@/components/ui/SectionTitle'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'

interface Step {
  id: string
  title: string
  description: string
  content: string[]
}

interface CodeExample {
  title: string
  description: string
  code: string
  image: string
}

export default function ServicesPageContent({
  steps,
  codeExamples,
}: {
  steps: Step[]
  codeExamples: CodeExample[]
}) {
  return (
    <main id="main-content">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <SectionTitle centered>
              Servicii MAO
            </SectionTitle>
            <p className="font-inter font-400 text-lg text-white/80 mt-6">
              De la idee la lansare și optimizare, într-un proces clar.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Process Steps */}
      <section className="py-20">
        <Container>
          <div className="space-y-20">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                id={step.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true, margin: '-100px' }}
                className="grid lg:grid-cols-2 gap-12 items-center"
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-accent-from to-accent-to rounded-full flex items-center justify-center text-white font-poppins font-700 text-lg">
                      {index + 1}
                    </div>
                    <h2 className="font-poppins font-700 text-2xl lg:text-3xl text-white">
                      {step.title}
                    </h2>
                  </div>
                  <p className="font-inter font-400 text-white/80 mb-8 text-lg">
                    {step.description}
                  </p>
                  <ul className="space-y-3">
                    {step.content.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-2 h-2 bg-accent-from rounded-full mt-2"></div>
                        <span className="font-inter font-400 text-white/70">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="glass-card rounded-xl p-8 h-full">
                    <div className="w-full h-64 bg-gradient-to-br from-accent-from/20 to-accent-to/20 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gradient-to-r from-accent-from to-accent-to rounded-full flex items-center justify-center mx-auto mb-4">
                          <span className="text-white font-poppins font-700 text-xl">
                            {index + 1}
                          </span>
                        </div>
                        <p className="font-inter font-500 text-white/80">
                          {step.title}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Code Examples Section */}
      <section className="py-20 bg-white/5">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-16"
          >
            <SectionTitle centered>
              Exemple de cod (branduite MAO)
            </SectionTitle>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {codeExamples.map((example, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true, margin: '-100px' }}
              >
                <Card className="h-full">
                  <div className="mb-4">
                    <h3 className="font-poppins font-600 text-xl text-white mb-2">
                      {example.title}
                    </h3>
                    <p className="font-inter font-400 text-white/60 text-sm">
                      {example.description}
                    </p>
                  </div>

                  {/* Code Preview */}
                  <div className="bg-background rounded-lg p-4 mb-4 overflow-hidden">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <pre className="text-xs text-white/80 overflow-x-auto">
                      <code>{example.code}</code>
                    </pre>
                  </div>

                  <Button variant="secondary" size="sm" className="w-full">
                    Vezi detalii
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Mini CTA */}
      <section className="py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center"
          >
            <h2 className="font-poppins font-700 text-2xl lg:text-3xl text-white mb-6">
              Vrei un plan pentru proiectul tău?
            </h2>
            <Button href="/contact" size="lg">
              Contactează-ne
            </Button>
          </motion.div>
        </Container>
      </section>

      <Footer />
    </main>
  )
}



