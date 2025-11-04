import fs from "fs";
import path from "path";

const userPath = path.resolve('./data/myData.json');
export const getAllUsers = () => {
    const users = fs.readFileSync(userPath,'utf-8');
    return JSON.parse(users);
}

