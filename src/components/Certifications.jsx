import { motion } from "framer-motion";

// ✅ import logos
import aws from "../assets/certifications/aws.png";
import mongodb from "../assets/certifications/mongodb.png";
import salesforce from "../assets/certifications/salesforce.png";
import cambridge from "../assets/certifications/cambridge.png";

const certifications = [
  {
    name: "AWS Certified Cloud Practitioner",
    image: aws,
  },
  {
    name: "MongoDB Certified Associate Developer",
    image: mongodb,
  },
  {
    name: "Salesforce Certified AI Associate",
    image: salesforce,
  },
  {
    name: "Linguaskills Certification",
    image: cambridge,
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-32 px-6 text-black dark:text-white"
    >
      <h2 className="text-5xl font-bold mb-16 text-center">
        Certifications
      </h2>

      <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">

        {certifications.map((cert, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-6 p-6 rounded-2xl 
                       backdrop-blur-xl 
                       bg-white/10 dark:bg-white/5 
                       border border-white/20
                       shadow-[0_0_25px_rgba(59,130,246,0.15)]
                       hover:shadow-[0_0_40px_rgba(59,130,246,0.25)]
                       transition duration-300"
          >
            
            {/* 🖼️ Logo */}
            <img
              src={cert.image}
              alt={cert.name}
              className="w-14 h-14 object-contain"
            />

            {/* 📄 Text */}
            <h3 className="text-lg md:text-xl font-semibold">
              {cert.name}
            </h3>

          </motion.div>
        ))}

      </div>
    </section>
  );
}