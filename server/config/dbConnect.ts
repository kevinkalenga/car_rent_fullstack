import mongoose from "mongoose";

export const dbConnect = async () => {
  const DB_URI = process.env.MONGO_URL;

  if (!DB_URI) {
    throw new Error("MONGO_URL manquant dans les variables d'environnement");
  }

  try {
    const con = await mongoose.connect(DB_URI);
    console.log(`MongoDB connecté: ${con.connection.host}`);
  } catch (error) {
    console.error("Erreur de connexion MongoDB:", error);
    process.exit(1);
  }
};