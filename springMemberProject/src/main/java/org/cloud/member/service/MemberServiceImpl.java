package org.cloud.member.service;

import java.util.List;

import org.cloud.member.dto.MemberDto;
import org.cloud.member.mapper.MemberMapper;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class MemberServiceImpl implements MemberService {
	
	private final MemberMapper memberMapper;

	@Override
	public List<MemberDto> selectMemberList() {
		// TODO Auto-generated method stub
		return memberMapper.selectMemberList();
	}
	
	@Override
	public void insertMember(MemberDto memberDto) {
		// TODO Auto-generated method stub
		memberMapper.insertMember(memberDto);
	}
	
	@Override
	public MemberDto seletMemberDetail(String id) {
		// TODO Auto-generated method stub
		return memberMapper.seletMemberDetail(id);
	}
	
	@Override
	public void updateMember(MemberDto memberDto) {
		// TODO Auto-generated method stub
		memberMapper.updateMember(memberDto);
	}
	
	@Override
	public void deleteMember(String id) {
		// TODO Auto-generated method stub
		memberMapper.deleteMember(id);
	}
}
