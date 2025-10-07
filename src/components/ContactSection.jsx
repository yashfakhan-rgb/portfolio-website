import { Mail, Linkedin, MessageSquare } from "lucide-react";

export const ContactSection = () => {
  return (
    <section className="py-24 px-16 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-primary">
          Get In <span className="text-primary">Touch</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Have a project in mind or want to collaborate? Feel free to reach out.
          I'm always open to discussing new opportunities.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-2xl font-semibold text-primary mb-10">
              Contact Information
            </h3>

            <div className="space-y-6 w-full">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Mail className="text-primary w-6 h-6" />
                </div>
                <div>
                  <p className="font-medium text-primary">Email</p>
                  <a
                    href="mailto:yashfakhan395@gmail.com"
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    yashfakhan395@gmail.com
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Linkedin className="text-primary w-6 h-6" />
                </div>
                <div>
                  <p className="font-medium text-primary">LinkedIn</p>
                  <a
                    href="https://www.linkedin.com/in/yashfa-nadeem"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    Yashfa Nadeem
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <MessageSquare className="text-primary w-6 h-6" />
                </div>
                <div>
                  <p className="font-medium text-primary">WhatsApp</p>
                  <a
                    href="https://wa.me/923435423861"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    +92 343 5423861
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            className="space-y-6"
            action="https://formspree.io/f/mkgqvnpn"
            method="POST"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-primary font-medium mb-2"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white text-black"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-primary font-medium mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white text-black"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-primary font-medium mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white text-black"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-all"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
