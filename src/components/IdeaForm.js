"use client";
const categories=["Tech","Health","AI","Education","Finance","Environment","E-commerce","Social Impact","Other"];
export const emptyIdea={title:"",shortDescription:"",detailedDescription:"",category:"Tech",tags:"",imageURL:"",estimatedBudget:"",targetAudience:"",problemStatement:"",proposedSolution:""};
export default function IdeaForm({value,onChange,onSubmit,submitLabel="Save Idea",busy=false}){
 const set=(key,val)=>onChange({...value,[key]:val});
 return <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
  <div className="md:col-span-2"><label className="label">Idea Title *</label><input className="input" required value={value.title} onChange={e=>set('title',e.target.value)} placeholder="e.g. Smart crop disease assistant"/></div>
  <div className="md:col-span-2"><label className="label">Short Description *</label><textarea className="input min-h-24" required maxLength={220} value={value.shortDescription} onChange={e=>set('shortDescription',e.target.value)} placeholder="A concise summary of the idea"/></div>
  <div className="md:col-span-2"><label className="label">Detailed Description *</label><textarea className="input min-h-36" required value={value.detailedDescription} onChange={e=>set('detailedDescription',e.target.value)} placeholder="Explain how the idea works"/></div>
  <div><label className="label">Category *</label><select className="input" value={value.category} onChange={e=>set('category',e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></div>
  <div><label className="label">Tags (optional)</label><input className="input" value={value.tags} onChange={e=>set('tags',e.target.value)} placeholder="AI, SaaS, agriculture"/></div>
  <div><label className="label">Image URL *</label><input className="input" type="url" required value={value.imageURL} onChange={e=>set('imageURL',e.target.value)} placeholder="https://..."/></div>
  <div><label className="label">Estimated Budget (optional)</label><input className="input" value={value.estimatedBudget} onChange={e=>set('estimatedBudget',e.target.value)} placeholder="$10,000 or BDT 5 lakh"/></div>
  <div className="md:col-span-2"><label className="label">Target Audience *</label><input className="input" required value={value.targetAudience} onChange={e=>set('targetAudience',e.target.value)} placeholder="Who will use this product?"/></div>
  <div className="md:col-span-2"><label className="label">Problem Statement *</label><textarea className="input min-h-28" required value={value.problemStatement} onChange={e=>set('problemStatement',e.target.value)} placeholder="What problem are you solving?"/></div>
  <div className="md:col-span-2"><label className="label">Proposed Solution *</label><textarea className="input min-h-28" required value={value.proposedSolution} onChange={e=>set('proposedSolution',e.target.value)} placeholder="How will your solution solve it?"/></div>
  <div className="md:col-span-2"><button disabled={busy} className="btn btn-primary min-w-36" type="submit">{busy?"Saving...":submitLabel}</button></div>
 </form>
}
