package org.cloud.member.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.cloud.member.dto.MemberDto;

@Mapper
public interface MemberMapper {

	List<MemberDto> selectMemberList();
	void insertMember(MemberDto memberDto);
	MemberDto seletMemberDetail(String id);
	void updateMember(MemberDto memberDto);
	void deleteMember(String id);
}
