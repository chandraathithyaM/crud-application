package com;

// import java.util.Arrays;
import java.util.List;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

// import scala.collection.immutable.List;
@CrossOrigin
@RequestMapping("/api/users")
@RestController

public class DemoController {
   @Autowired
    private UserRepository us;
@GetMapping

    public List<UserEntity> getusers(String[] args) {
        return us.findAll();
    }
    @PostMapping
    public UserEntity CreateUser(@RequestBody UserEntity user){
        return us.save(user);
    }
    @GetMapping("/{id}")
    public UserEntity getUserByuser(@PathVariable Long id){
        return us.findById(id).orElseThrow(()-> new ResourceNotFound("User not Found:"+id));
    }
    @PutMapping("/{id}")
    public UserEntity UpdateByUser(@RequestBody UserEntity use,@PathVariable Long id){
        UserEntity data=us.findById(id).orElseThrow(()-> new ResourceNotFound("user not found"+id));
        data.setname(use.getname());
        data.setphone(use.getphone());
        data.setmail(use.getmail());
        return us.save(data);
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<?> Deleteuser(@PathVariable Long id){
        UserEntity delete = us.findById(id).orElseThrow(()-> new ResourceNotFound("user not found"+id));
         us.delete(delete);
        return ResponseEntity.ok().build();
    }
}
 