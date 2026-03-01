package com.chat.dto;

import org.hibernate.grammars.hql.HqlParser.NthSideClauseContext;

public class AuthResponse {
    private String token;
    private String role;
    private String name;
    private Long id;
    private String stdYear;
    private String division;
    private String rollNumber;



    public AuthResponse(String token, String role, String name, Long id, String stdYear, String division,
			String rollNumber) {
		super();
		this.token = token;
		this.role = role;
		this.name = name;
		this.id = id;
		this.stdYear = stdYear;
		this.division = division;
		this.rollNumber = rollNumber;
	}

	public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}
	
	public AuthResponse() {
		// TODO Auto-generated constructor stub
	}

	public String getStdYear() {
		return stdYear;
	}

	public void setStdYear(String stdYear) {
		this.stdYear = stdYear;
	}

	public String getDivision() {
		return division;
	}

	public void setDivision(String division) {
		this.division = division;
	}

	public String getRollNumber() {
		return rollNumber;
	}

	public void setRollNumber(String rollNumber) {
		this.rollNumber = rollNumber;
	}
	
	

}
