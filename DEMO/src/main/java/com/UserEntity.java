package com;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
@Entity
@Table(name="crud_app")
public class UserEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false,unique=true)
    private String name;
    @Column(nullable = false)
    private Long phone;
    @Column(nullable = false)
    private String mail;
    public UserEntity() {
    }
    public UserEntity(Long id,String name, Long phone, String mail) {
        this.id=id;
        this.name = name;
        this.phone = phone;
        this.mail = mail;
    }
    public String getname() {
        return name;
    }
    public void setname(String name) {
        this.name = name;
    }
    public Long getphone() {
        return phone;
    }
    public void setphone(Long phone) {
        this.phone = phone;
    }
    public String getmail() {
        return mail;
    }
    public void setmail(String mail) {
        this.mail = mail;
    }
    public Long getId() { 
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }


}
