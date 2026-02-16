//ให้ controller เรียก service 
import { registerService, loginService} from "../services/service.js";

/// auth controllers ///
// register controller

export const register = async  (req, res) => {
  
try {

  // ดึงข้อมูลจาก req.body client 
  const { username, email, password, first_name, last_name } = req.body;

  // validation

  // ตรวจสอบว่า มีค่าครบไหม
  if(!username || !email || !password || !first_name || !last_name){
    return res.status(400).json({
      success: false,
      message:"all fields are required"
    });
  }

  // ตรวจสอบความยาว password ขั้นต่ำ
  if(password.length < 6){
    return res.status(400).json({
      success: false,
      message: "password must be at least 6 characters",
    });
  }

  //เรียก service layer

  //ส่งข้อมูลให้ service  ทำ business logic
  const result = await registerService({ 
    username,
    email,
    password,
    first_name,
    last_name });

  //ถ้า service ตอบกลับว่าไม่สำเร็จ 
  if(!result.success){
    return res.status(400).json(result);
  }

  // ส่ง response กลับ 
  return res.status(201).json({
    success: true,
    message: "register successful",
    // data: result.data || null
  });

}catch (error) {
   // ถ้าเกิด error จาก database หรือ logic ภายใน
   console.error(error); // log ไว้ดูใน server

  return res.status(500).json({
    success: false,
    message: "internal server error"
  });
}
}

// login controller

export const login = async (req, res) => {
    try {
      // ดึงค่า จาก body
        const { username, password } = req.body;
    
      //validation
        if (!username || !password) {
          return res.status(400).json({
            success: false,
            message: "username and password are required",
          });
        }
    
      // เรียก service
        const loginResult = await loginService({ username, password });
      
      // ถ้า service ไม่สำเร็จ (เช่น password ผิด)
      if(!loginResult.success){
        return res.status(401).json({
          success: false,
          message: "invalid username or password"
        });
      }

      //ถ้าสำเร็จ 
      return res.status(200).json({
        success: true,
        message: "login successful",
        token: loginResult.token
      });

      } catch (error) {
        // error จาก server 
        console.error(error)
        res.status(500).json({
          success: false,
          message: "internal server error",
        });
      }
  };
  
  // logout
  // คือแจ้งให้ client ให้ลบ token ฝั่งตัวเอง

  export const logout = async (req, res) =>{
    try{

      //ส่ง response กลับว่า logout สำเร็จ
      //ไม่ลบข้อมูลใดๆ ใน database
      // JWT ไม่เก็บสถานะ ไว้ที่ server
      return res.status(200).json({
        success: true,
        message: "logout successful"
      })

    }catch (error){
      // เกิด error จาก server
return res.status(500).json({
  success: false,
  message: "internal server error",
  error: error.message
})

    }

  }