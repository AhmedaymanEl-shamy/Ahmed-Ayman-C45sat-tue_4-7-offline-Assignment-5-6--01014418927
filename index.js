const express = require("express")

const mysql = require("mysql2")

const app = express()

const connection = mysql.createConnection({
    host:"localhost",
    port:"3306",
    database:"retail",
    user:"root",
    password:''

})

connection.connect((err)=>{
    if(err){
   return console.log(err);
    }
    console.log("coneccted successfully");
    
})


/* using mysql CREATE DATABASE retail;

CREATE TABLE suppliers (
    s_id INT AUTO_INCREMENT PRIMARY KEY,
    s_name VARCHAR(255) NOT NULL,
    s_number VARCHAR(20) NOT NULL
);

use retail;
CREATE TABLE products (
    p_id INT AUTO_INCREMENT PRIMARY KEY,
    p_name VARCHAR(255) NOT NULL,
    p_price DECIMAL(10,2) NOT NULL,
    p_quntity INT NOT NULL,
    p_sub_id INT,
    FOREIGN KEY (p_sub_id) REFERENCES Suppliers(s_id)
);


CREATE TABLE sales (
    sales_id INT AUTO_INCREMENT PRIMARY KEY,
    products_id INT NOT NULL,
    quntity_sold INT NOT NULL,
    sales_date DATE NOT NULL,
    FOREIGN KEY (products_id) REFERENCES Products(p_id)
);

*/


app.use(express.json())
app.post("/supplier",(req,res,next)=>{
   const {supplierName,supplierNumber} =  req.body
    const supplerQuery=`INSERT INTO suppliers (s_name,s_number) VALUES (?,?)`
    connection.execute(supplerQuery,[supplierName,supplierNumber],(err,result,fildes)=>{
        if(err){
            return res.status(500).json({message:"invalid query",err})
        }

        res.status(200).json({message:"done",result})
        
    })
})

app.post("/product",(req,res,next)=>{
    console.log(req.body);
    
    const {porductName,productPrice,porductQuntity,supplierID} = req.body
    const productQuery=`INSERT INTO products (p_name,p_price,p_quntity,p_sub_id) VALUES (?,?,?,?)`
    connection.execute(productQuery,[porductName,productPrice,porductQuntity,supplierID],(err,result,filed)=>{
        if(err){
             return res.status(500).json({message:"invalid query",err})
        }
        
        return res.status(200).json({message:"done",result})
    })
})

app.post("/sale",(req,res,next)=>{
   const {productId,quntitySold,salesDate} =  req.body
    const salesQuery=`INSERT INTO sales (products_id,quntity_sold,sales_date) VALUES (?,?,?)`
    connection.execute(salesQuery,[productId,quntitySold,salesDate],(err,result,fildes)=>{
        if(err){
            return res.status(500).json({message:"invalid query",err})
        }

        res.status(200).json({message:"done",result})
        
    })
})


app.get("/products", (req, res) => {
  const sql = `
    SELECT Products.p_id, p_name, p_price, p_quntity, s_name
    FROM Products
    LEFT JOIN Suppliers ON Products.p_sub_id = Suppliers.s_id
  `;

    connection.execute(sql, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

app.get('/sales',(req,res)=>{
    const getSalesQuery = `SELECT sales_id , p_name , quntity_sold , sales_date from sales inner join products on sales.products_id = products.p_id`
    connection.execute(getSalesQuery,(err,result)=>{
    if (err) return res.status(500).send(err);
    res.json(result);
    })
})

// rest of retai;

// 2-add column

// const addCoullmnQuery = `ALTER TABLE products ADD category varchar(200)`
// connection.execute(addCoullmnQuery,(err,result)=>{
// if (err) return console.log(err);

    
// console.log(result);

    
// })

// 3-delete coulmn

// const addCoullmnQuery = `ALTER TABLE products drop COLUMN category`
// connection.execute(addCoullmnQuery,(err,result)=>{
// if (err) return console.log(err);

    
// console.log(result);

    
// })


// 4-change contactnumber in suppliers

// const addCoullmnQuery = `ALTER TABLE suppliers MODIFY s_number varchar(15)`
// connection.execute(addCoullmnQuery,(err,result)=>{
// if (err) return console.log(err);

    
// console.log(result);

    
// })

// 5-add not null to productName

// const addCoullmnQuery = `ALTER TABLE products MODIFY p_name varchar(255) NOT NULL`
// connection.execute(addCoullmnQuery,(err,result)=>{
// if (err) return console.log(err);

    
// console.log(result);

    
// })


// 6-basic inserts
// A

// app.post("/supplier",(req,res,next)=>{
//     const supplerQuery=`INSERT INTO suppliers (s_name,s_number) VALUES (?,?)`
//     connection.execute(supplerQuery,['FreshFoods','01001234567'],(err,result,fildes)=>{
//         if(err){
//             return res.status(500).json({message:"invalid query",err})
//         }

//         res.status(200).json({message:"done",result})
        
//     })
// })

    // b-

// app.post("/products",(req,res,next)=>{
    
//     const productQuery=`INSERT INTO products (p_name,p_price,p_quntity,p_sub_id) VALUES (?,?,?,?)`
//     // connection.execute(productQuery,['Milk',15.00,50,3 /* as FreshFood id in my sql */],(err,result,filed)=>{
//     // connection.execute(productQuery,['Bread',10.00,30,3 /* as FreshFood id in my sql */],(err,result,filed)=>{
//     connection.execute(productQuery,['Eggs',20.00,40,3 /* as FreshFood id in my sql */],(err,result,filed)=>{
//         if(err){
//              return res.status(500).json({message:"invalid query",err})
//         }
        
//         return res.status(200).json({message:"done",result})
//     })
// })

// c-

// app.post("/sales",(req,res,next)=>{
//     const salesQuery=`INSERT INTO sales (products_id,quntity_sold,sales_date) VALUES (?,?,?)`
//     connection.execute(salesQuery,[7 /*milk id in my sql*/ ,2,'2025-05-20'],(err,result,fildes)=>{
//         if(err){
//             return res.status(500).json({message:"invalid query",err})
//         }

//         res.status(200).json({message:"done",result})
        
//     })
// })

// 7-update price 

app.patch('/product',(req,res,next)=>{
    const supplerQuery=`UPDATE products set p_price=? where p_name = ?`
    connection.execute(supplerQuery,[25.00,'Bread'],(err,result,fildes)=>{
        if(err){
            return res.status(500).json({message:"invalid query",err})
        }

        res.status(200).json({message:"done",result})
})
})

// 8-delete 

app.delete('/product',(req,res,next)=>{
    const deleteQuery=`DELETE FROM products where p_name = ?`
    connection.execute(deleteQuery,['Eggs'],(err,result,fildes)=>{
        if(err){
            return res.status(500).json({message:"invalid query",err})
        }

        res.status(200).json({message:"done",result})
})
})

// 9-

// app.get('/product/quntity',(req,res,next)=>{
//     const supplerQuery=`SELECT SUM(sales.quntity_sold) as totalsales from products left join sales on products.p_id = sales.sales_id `
//     connection.execute(supplerQuery,(err,result,fildes)=>{
//         if(err){
//             return res.status(500).json({message:"invalid query",err})
//         }
        
//         res.status(200).json({message:"done",result})
// })
// })

// 10-

// app.get('/product',(req,res,next)=>{
//    console.log(req.query);
    
//     const supplerQuery=`SELECT * from products ORDER BY p_quntity desc LIMIT 1`
//     connection.execute(supplerQuery,(err,result,fildes)=>{
//         if(err){
//             return res.status(500).json({message:"invalid query",err})
//         }
        
//         res.status(200).json({message:"done",result})
// })
// })

// 11-

app.get('/supplier',(req,res,next)=>{
   console.log(req.query);
    
    const supplerQuery=`SELECT * from suppliers where s_name like ?`
    connection.execute(supplerQuery,["F%"],(err,result,fildes)=>{
        if(err){
            return res.status(500).json({message:"invalid query",err})
        }
        
        res.status(200).json({message:"done",result})
})
})

// 12-

// app.get('/product',(req,res,next)=>{
    
//     const supplerQuery=`SELECT products.p_name from products LEFT JOIN sales on products.p_id = sales.sales_id where sales.products_id IS NUll  `
//     connection.execute(supplerQuery,(err,result,fildes)=>{
//         if(err){
//             return res.status(500).json({message:"invalid query",err})
//         }
        
//         res.status(200).json({message:"done",result})
// })
// })

// 13-

app.get('/product',(req,res,next)=>{
    
    const supplerQuery=`SELECT products.p_name,sales.sales_date from sales JOIN products on products.p_id = sales.sales_id `
    connection.execute(supplerQuery,(err,result,fildes)=>{
        if(err){
            return res.status(500).json({message:"invalid query",err})
        }
        
        res.status(200).json({message:"done",result})
})

})

// 14-

    // const userQuery = ` CREATE USER 'store_masnager'@'localhost' IDENTIFIED BY '12345';`
    // connection.execute(userQuery,(err,result)=>{
    //     if(err){
    //         return console.log("invalid query",err);
            
    //     }

    //     return console.log(result)
    // })

    // 14-


//   

    // 15-

//    const revokeUpdateQuery = `REVOKE UPDATE
// ON retail_store.*
// FROM 'store_manager'@'localhost';`
//     connection.execute(revokeUpdateQuery,(err,result)=>{
//         if(err){
//             return console.log("invalid query",err);
            
//         }

//         return console.log(result)
//     })
   

    const grantDeleteQuery = `GRANT DELETE
ON retail.Sales
TO 'store_manager'@'localhost';`

connection.execute(grantDeleteQuery,(err,result)=>{
    if(err)return console.log("invalid query",err);

    console.log(result);
    
    
})

const port = 3000
app.listen(3000,()=>{
    console.log("app is running on server",port);
    
})