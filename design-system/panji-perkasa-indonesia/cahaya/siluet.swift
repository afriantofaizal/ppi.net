// siluet.swift <masuk.jpg> <keluar.png> : memisahkan orang dari latar dengan Vision bawaan macOS (di komputer ini, tanpa internet).
import Vision
import CoreImage
import Foundation
let a = CommandLine.arguments, src = CIImage(contentsOf: URL(fileURLWithPath: a[1]))!
let q = VNGeneratePersonSegmentationRequest(); q.qualityLevel = .accurate; q.outputPixelFormat = kCVPixelFormatType_OneComponent8
try VNImageRequestHandler(ciImage: src).perform([q])
let m = CIImage(cvPixelBuffer: q.results!.first!.pixelBuffer)
let s = m.transformed(by: CGAffineTransform(scaleX: src.extent.width / m.extent.width, y: src.extent.height / m.extent.height))
try CIContext().writePNGRepresentation(of: s, to: URL(fileURLWithPath: a[2]), format: .L8, colorSpace: CGColorSpace(name: CGColorSpace.linearGray)!)
print(a[2], m.extent.size, src.extent.size)
