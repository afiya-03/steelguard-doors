import sharp from "sharp";
import fs from "fs";
import path from "path";


// Original images folder

const inputFolder = "./src/assets/images";


// New webp folder

const outputFolder = "./src/assets/webp";




// Create webp folder if not exists

if(!fs.existsSync(outputFolder)){

    fs.mkdirSync(outputFolder);

}




// Read all images

fs.readdirSync(inputFolder).forEach(async(file)=>{


    const ext = path.extname(file);


    if(
        ext === ".jpg" ||
        ext === ".jpeg" ||
        ext === ".png"
    ){



        const filename =
        path.basename(file,ext);



        await sharp(
            `${inputFolder}/${file}`
        )


        // resize image

        .resize(1200)



        // convert webp

        .webp({

            quality:80

        })


        .toFile(

        `${outputFolder}/${filename}.webp`

        );



        console.log(
            `${file} converted`
        );



    }


});