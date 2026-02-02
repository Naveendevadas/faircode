'use strict';

const list = require('../models/list')

module.exports = {
  up: (models, mongoose) => {
    return models.list.insertMany([
      {
        _id: "69688b057f1f3e05ac679a3f",
        list: "admin"
      },
      {
        _id: "69688b717f1f3e05ac679a40",
        list: "users"
      }, 
      
    ]).then(res => {
      // Prints "1"
      console.log(res.insertedCount);
    });
    
  },

  down: (models, mongoose) => {
    return models.list.deleteMany({
      id : {
        $in :[
          "69688b057f1f3e05ac679a3f",
          "69688b717f1f3e05ac679a40",
        ]
      }
    })
    .then(res => {
      // Prints "1"
      console.log(res.deletedCount);
      });
    
  }
};
