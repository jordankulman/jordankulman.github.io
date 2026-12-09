import { generateBrandKit } from './brand.mjs';
import fs from 'fs';
import path from 'path';

async function executeBrandKit() {
    console.log("--- STARTING RALPH LOOP EXECUTION ---");
    
    const briefData = JSON.parse(fs.readFileSync('../briefs/example-studio.json', 'utf-8'));
    
    const clientSlug = 'example-studio';
    const outputDir = generateBrandKit(briefData, clientSlug);
    
    console.log(`Sample kit generated at: ${outputDir}`);
    console.log("--- EXECUTION COMPLETE. Check samples/example-studio/deliverables for assets. ---");
}

executeBrandKit();