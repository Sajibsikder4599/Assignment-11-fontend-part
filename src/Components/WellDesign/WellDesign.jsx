import { motion } from "framer-motion";
import CountUp from "react-countup";

export default function WellDesign() {
  const stats = [
    { number: 10000, label: "Books Delivered" },
    { number: 50, label: "Districts Covered" },
    { number: 5000, label: "Happy Customers" },
  ];

  return (
    <section style={{ textAlign: "center", padding: "4rem 0" }}>
      <h2 className=" text-3xl font-bold flex items-center justify-center mb-5">
        📚 <p className="text-gradiant ml-2">Book Lover's Stats</p>
      </h2>
      <div style={{ display: "flex", justifyContent: "center", gap: "3rem" }}>
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
          >
            <h3 className="font-bold text-gradiant text-2xl my-5">
              <CountUp end={stat.number} duration={2} />+
            </h3>
            <p className="text-emerald-400">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
