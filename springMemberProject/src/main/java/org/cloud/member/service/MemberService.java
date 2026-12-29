package org.cloud.member.service;

import java.util.List;

import org.cloud.member.dto.MemberDto;

public interface MemberService {
	
	List<MemberDto> selectMemberList();
	void insertMember(MemberDto memberDto);
	MemberDto seletMemberDetail(String id);
	void updateMember(MemberDto memberDto);
	void deleteMember(String id);
}
