import ContactCard from "./ContactCard";
import { personalLinks } from "../../data/PersonalLinks";

export default function Contact() {
    return (
        <section id="contact" className="bg-gray-100 dark:bg-gray-900 max-w-full mx-auto py-20 px-6">
            <h2 className="text-4xl font-bold text-center mb-3">Contact</h2>
            <h2 className="mb-6 font-semibold text-center text-blue-500">Let's connect and work together</h2>
            <div className="flex  justify-center mt-8"
            >
             {
                 personalLinks.map( (l) => (
                     <ContactCard  
                        
                        personalLinks={l}
                     />
                 ))
             }
            </div>
        </section>
    );
}