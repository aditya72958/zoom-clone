import bcrypt from "bcrypt";
let password="abc";
let password2="kkk";
let bcrypt_testing=async()=>{
    let hash_password =await bcrypt.hash(password,10);//3. bcrypt.hash() use karke password hash karna hai.
    let hash_password2=await bcrypt.hash(password,10);
    console.log(password);//4. Original password print karna hai.
    console.log(hash_password);//aur generated hash print karna hai.
    console.log(await bcrypt.compare(password,hash_password));//bcrypt.compare() se correct password verify karna hai.
    console.log(await bcrypt.compare(password2,hash_password));//Incorrect password bhi verify karna hai.
    console.log(await bcrypt.compare(password,hash_password));//Same password ko dobara hash karke dono hashes compare karne hain.
    console.log(await bcrypt.compare(password,hash_password2));//Same password ko dobara hash karke dono hashes compare karne hain.
}
bcrypt_testing();

