import { Mail, Phone, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contato/ContactForm";

const Contato = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-24 sm:py-32 text-center bg-muted/30">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold font-sans">Fale Conosco</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Estamos prontos para ouvir sobre seu projeto. Preencha o formulário ou utilize um de nossos canais de contato.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            {/* Form Column */}
            <div>
              <h2 className="text-3xl font-bold font-sans mb-2">Envie uma mensagem</h2>
              <p className="text-muted-foreground mb-6">Nossa equipe responderá o mais breve possível.</p>
              <ContactForm />
            </div>

            {/* Info Column */}
            <div className="bg-muted/50 p-8 rounded-lg">
              <h2 className="text-3xl font-bold font-sans mb-6">Informações de Contato</h2>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <div className="bg-accent rounded-full p-3 mr-4">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold font-sans text-lg">Endereço</h3>
                    <p className="text-muted-foreground">Niterói, Rio de Janeiro</p>
                    <p className="text-sm text-muted-foreground">(Atendimento sob agendamento)</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-accent rounded-full p-3 mr-4">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold font-sans text-lg">Email</h3>
                    <a href="mailto:contato@aurafacilities.com.br" className="text-muted-foreground hover:text-primary transition-colors">
                      contato@aurafacilities.com.br
                    </a>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-accent rounded-full p-3 mr-4">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold font-sans text-lg">WhatsApp</h3>
                    <a href="https://wa.me/5521999998888" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                      (21) 99999-8888
                    </a>
                  </div>
                </li>
              </ul>
               <div className="mt-8">
                <div className="aspect-w-16 aspect-h-9 bg-gray-300 rounded-md flex items-center justify-center">
                  <p className="text-gray-500">Map placeholder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contato;