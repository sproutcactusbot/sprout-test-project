#!/usr/bin/env node

const sprouts = [
  `
    
    
    
    
    
    |
=========`,
  `
    
    
    
    
    |
    |
=========`,
  `
    
    
   
    🌱
    |
    |
=========`,
  `
    🌱
   /|\\
  / | \\
 /  |  \\
    |
    |
=========`
];

async function animate() {
  for (const frame of sprouts) {
    console.clear();
    console.log(frame);
    console.log("\n  S P R O U T");
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  console.log("\n🌱 Your sprout has grown! 🌱\n");
}

animate();
