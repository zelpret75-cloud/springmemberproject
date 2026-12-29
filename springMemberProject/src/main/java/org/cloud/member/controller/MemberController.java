package org.cloud.member.controller;

import java.util.List;

import org.cloud.member.dto.MemberDto;
import org.cloud.member.service.MemberService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
@RequestMapping("/member")
public class MemberController {

	private final MemberService memberService;
	
	@GetMapping("/memberList.do")
	public String selectMemberList(Model model) {
		List<MemberDto> list = memberService.selectMemberList();
		model.addAttribute("memberList", list);
		return "member/memberList";
	}
	
	@GetMapping("/openMemberInsert.do")
	public String openMemberInsert() {
		return "member/memberInsert";
	}
	
	@PostMapping("/insertMember.do")
	public String insertMember(MemberDto memberDto) {
		memberService.insertMember(memberDto);
		return "redirect:/member/memberList.do";
	}
	
	@GetMapping("/memberDetail.do")
	public String selectMemberDetail(@RequestParam("id") String id, Model model) {
		MemberDto member = memberService.seletMemberDetail(id);
		model.addAttribute("member", member);
		return "member/memberDetail";
	}
	
	@PostMapping("/updateMember.do")
	public String updateMembmer(MemberDto memberDto) { //@ModelAttribute 생략 가능
		memberService.updateMember(memberDto);
		return "redirect:/member/memberDetail.do?id=" + memberDto.getId();
	}
	
	@GetMapping("/deleteMember.do")
	public String deleteMember(@RequestParam("id") String id) {
		memberService.deleteMember(id);
		return "redirect:/member/memberList.do";
	}
}




