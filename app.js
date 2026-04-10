function login(username, password) { 
  if (!username || !password) { 
    return "Fields required"; 
  } 
  if (username === "admin" && password === "1234") { 
    return "Login successful"; 
  } 
  return "Invalid credentials"; 
} 
console.log(login("admin", "1234")); 