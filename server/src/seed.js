import "dotenv/config";
import bcrypt from "bcryptjs";
import sequelize from "./config/database.js";
import Admin from "./models/Admin.js";
import Inquiry from "./models/Inquiry.js";

async function seed() {
  try {
    await sequelize.sync({ force: true });

    const hash = await bcrypt.hash("admin123", 10);
    await Admin.create({
      email: "admin@kdralsaluation.com",
      password_hash: hash,
      name: "Ahmad Salihin",
    });

    const inquiries = [
      { status: "New", type: "Quote Request", name: "Farah Zulkifli", email: "farah.z@example.com", phone: "+60 12-345 6789", location: "Bangsar, Kuala Lumpur", project_type: "Renovation", budget: "RM 150k – RM 300k", message: "Looking to fully renovate a 4-bedroom condo, including kitchen and 3 bathrooms. Would like to schedule a site visit within 2 weeks.", has_photo: true },
      { status: "New", type: "Contact", name: "James Lee", email: "james.lee@example.com", phone: "+60 16-882 4419", message: "Do you handle heritage shophouse restoration work in KL? Have a Jalan Panggung property that needs conservation-compliant renovation." },
      { status: "In Progress", type: "Quote Request", name: "Sarah Chandran", email: "sarah.c@example.com", phone: "+60 19-772 1103", location: "Damansara Heights", project_type: "Residential Construction", budget: "RM 1.5M – RM 3M", message: "New-build 3-storey bungalow on a 6,000 sqft lot. Have architect drawings. Need pricing for structural + M&E + fit-out packaged.", has_photo: true },
      { status: "In Progress", type: "Quote Request", name: "Daniel Ooi", email: "d.ooi@example.com", phone: "+60 11-2044 5588", location: "Shah Alam", project_type: "Commercial Construction", budget: "RM 5M+", message: "Warehouse extension of 40,000 sqft on existing lot. Need timeline estimate as we have a tenant deadline in Q2 2027." },
      { status: "Resolved", type: "Contact", name: "Mei Yee Tan", email: "meiyee@example.com", phone: "+60 13-882 4402", message: "Following up on the roof leak inspection last week. All good, quote received and approved. Please schedule the works." },
      { status: "New", type: "Quote Request", name: "Rajesh Menon", email: "rajesh.m@example.com", phone: "+60 12-559 8821", location: "Petaling Jaya", project_type: "Renovation", budget: "RM 80k – RM 150k", message: "Kitchen + master bathroom renovation. Family will be living in the unit throughout, so dust control and working hours matter." },
      { status: "Resolved", type: "Quote Request", name: "Nur Amira", email: "n.amira@example.com", phone: "+60 14-772 3311", location: "Subang Jaya", project_type: "Roofing", budget: "RM 30k – RM 80k", message: "Re-roofing of 2-storey semi-D. Existing tiles cracked in multiple spots." },
      { status: "Archived", type: "Contact", name: "Anonymous", email: "test@example.com", phone: "-", message: "Test inquiry — please ignore." },
      { status: "In Progress", type: "Quote Request", name: "Karen Yap", email: "karen.yap@example.com", phone: "+60 17-224 9910", location: "Mont Kiara", project_type: "Renovation", budget: "RM 300k – RM 600k", message: "Full condo gut renovation, ~2,200 sqft. Need structural wall changes reviewed by your engineer.", has_photo: true },
      { status: "Resolved", type: "Contact", name: "Ismail Bin Hassan", email: "ismail.h@example.com", phone: "+60 19-887 5544", message: "Thanks for the quick response on the site visit. Will confirm next steps after board meeting." },
    ];

    for (const data of inquiries) {
      await Inquiry.create(data);
    }

    console.log("Seed complete: admin + 10 inquiries created.");
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

seed();
