import mongoose from "mongoose";

class Database {
  private static instance: Database;
  public static getInstance(): Database {
    if (!this.instance) {
      this.instance = new this();
    }
    return this.instance;
  }

  public dbConnect = async () => {
    try {
      await mongoose.connect("mongodb://localhost:27017/successivedb");
      console.log("db connected successfully");
    } catch (error) {
      throw error;
    }
  };
}
export default Database.getInstance();
