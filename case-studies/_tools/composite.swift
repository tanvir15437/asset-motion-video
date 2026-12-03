// usage: composite <mockup> <screen> <out> tlx tly trx try brx bry blx bly [radius]
import Foundation; import CoreImage; import ImageIO; import UniformTypeIdentifiers
let a=CommandLine.arguments
let mock=CIImage(contentsOf: URL(fileURLWithPath:a[1]))!
var scr=CIImage(contentsOf: URL(fileURLWithPath:a[2]))!
let H=mock.extent.height
func p(_ i:Int)->CIVector{ CIVector(x:CGFloat(Double(a[i])!), y:H-CGFloat(Double(a[i+1])!)) }
let tl=p(4), tr=p(6), br=p(8), bl=p(10)
// crop screen to target aspect (approx from top edge / left edge lengths)
let wT=hypot(tr.x-tl.x,tr.y-tl.y), hL=hypot(tl.x-bl.x,tl.y-bl.y)
let targetAR=wT/hL, sw=scr.extent.width, sh=scr.extent.height
if sw/sh > targetAR { let nw=sh*targetAR; scr=scr.cropped(to:CGRect(x:0,y:0,width:nw,height:sh)) }
else { let nh=sw/targetAR; scr=scr.cropped(to:CGRect(x:0,y:sh-nh,width:sw,height:nh)) } // keep top of screen
scr=scr.transformed(by: CGAffineTransform(translationX:-scr.extent.minX,y:-scr.extent.minY))
let rad = a.count>12 ? Double(a[12])! : 0
if rad>0 {
  let e=scr.extent; let r=CGFloat(rad)*e.width
  let g=CIFilter(name:"CIRoundedRectangleGenerator",parameters:["inputExtent":CIVector(cgRect:e),"inputRadius":r,"inputColor":CIColor.white])!.outputImage!.cropped(to:e)
  scr=CIFilter(name:"CIBlendWithMask",parameters:[kCIInputImageKey:scr,kCIInputBackgroundImageKey:CIImage.empty(),kCIInputMaskImageKey:g])!.outputImage!.cropped(to:e)
}
let f=CIFilter(name:"CIPerspectiveTransform")!
f.setValue(scr,forKey:kCIInputImageKey)
f.setValue(tl,forKey:"inputTopLeft"); f.setValue(tr,forKey:"inputTopRight")
f.setValue(br,forKey:"inputBottomRight"); f.setValue(bl,forKey:"inputBottomLeft")
let warped=f.outputImage!
let out=warped.composited(over:mock).cropped(to:mock.extent)
let ctx=CIContext(); let cg=ctx.createCGImage(out,from:mock.extent)!
let d=CGImageDestinationCreateWithURL(URL(fileURLWithPath:a[3]) as CFURL,UTType.png.identifier as CFString,1,nil)!
CGImageDestinationAddImage(d,cg,nil); CGImageDestinationFinalize(d); print("ok",a[3])
