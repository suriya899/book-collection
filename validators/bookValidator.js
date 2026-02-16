//vaalidation ตรวสอบก่อนสร้างหนังสือใหม่
//เรียกก่อนเข้า controller createBook
export const validateCreateBook = (req, res, next) => {

    //ดึง title และ author ออกจาก req.body
    const { title, author } = req.body;
    
    //ตรวจสอบว่ามีค่า title และ author หรือไม่

    if (!title || !author) {
        return res.status(400).json({
            success: false,
            message: "title and aurhor are required"
        });
    }

    // ผ่าน ไปทำงานต่อที่ controller
    next();
}

//validation ตรวจสอบก่อนแก้ไขหนังสือ
export const validateUpdateBook = (req, res, next) => {

    //ดึง title และ author ออกจาก req.body
    const { title, author } = req.body;

    //ถ้าไม่ส่งอะไรมาเลย
    if(!title && !author){
        return res.status(400).json({
            success: false,
            message: "at least one field is require to update"
        });
    }
next();
}