"use client"

import React from "react";
import MDEditor from '@uiw/react-md-editor';

export default function MarkdownEditor({formData:{setContent,content}}:{formData:{
    content:string,
    setContent: React.Dispatch<React.SetStateAction<string>>
}}) {


  

  return (
    <div className="w-full overflow-hidden">
      <MDEditor
        preview="edit"
        value={content}
        onChange={(text)=>{console.log(text); setContent(text || '')}}
        style={{borderRadius:20,height:800,overflow:"hidden",border:"1px solid rgba(255, 255, 255, 0.2)",padding:10}}
        textareaProps={{
            placeholder: 'Whats on your mind?',
        }}
      />
      {/* <MDEditor.Markdown source={value} style={{ whiteSpace: 'pre-wrap',width:"100%" }} /> */}
    </div>
  );

}