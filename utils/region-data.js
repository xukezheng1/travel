/**
 * 中国省市区数据
 * 包含全国主要省市县数据
 */

const regionData = [
  {
    code: "110000",
    name: "北京市",
    children: [
      {
        code: "110100",
        name: "北京市",
        children: [
          { code: "110101", name: "东城区" },
          { code: "110102", name: "西城区" },
          { code: "110105", name: "朝阳区" },
          { code: "110106", name: "丰台区" },
          { code: "110107", name: "石景山区" },
          { code: "110108", name: "海淀区" },
          { code: "110109", name: "门头沟区" },
          { code: "110111", name: "房山区" },
          { code: "110112", name: "通州区" },
          { code: "110113", name: "顺义区" },
          { code: "110114", name: "昌平区" },
          { code: "110115", name: "大兴区" },
          { code: "110116", name: "怀柔区" },
          { code: "110117", name: "平谷区" },
          { code: "110118", name: "密云区" },
          { code: "110119", name: "延庆区" }
        ]
      }
    ]
  },
  {
    code: "120000",
    name: "天津市",
    children: [
      {
        code: "120100",
        name: "天津市",
        children: [
          { code: "120101", name: "和平区" },
          { code: "120102", name: "河东区" },
          { code: "120103", name: "河西区" },
          { code: "120104", name: "南开区" },
          { code: "120105", name: "河北区" },
          { code: "120106", name: "红桥区" },
          { code: "120110", name: "东丽区" },
          { code: "120111", name: "西青区" },
          { code: "120112", name: "津南区" },
          { code: "120113", name: "北辰区" },
          { code: "120114", name: "武清区" },
          { code: "120115", name: "宝坻区" },
          { code: "120116", name: "滨海新区" },
          { code: "120117", name: "宁河区" },
          { code: "120118", name: "静海区" },
          { code: "120119", name: "蓟州区" }
        ]
      }
    ]
  },
  {
    code: "130000",
    name: "河北省",
    children: [
      {
        code: "130100",
        name: "石家庄市",
        children: [
          { code: "130102", name: "长安区" },
          { code: "130104", name: "桥西区" },
          { code: "130105", name: "新华区" },
          { code: "130107", name: "井陉矿区" },
          { code: "130108", name: "裕华区" },
          { code: "130109", name: "藁城区" },
          { code: "130110", name: "鹿泉区" },
          { code: "130111", name: "栾城区" },
          { code: "130121", name: "井陉县" },
          { code: "130123", name: "正定县" },
          { code: "130125", name: "行唐县" },
          { code: "130126", name: "灵寿县" },
          { code: "130127", name: "高邑县" },
          { code: "130128", name: "深泽县" }
        ]
      },
      {
        code: "130200",
        name: "唐山市",
        children: [
          { code: "130202", name: "路南区" },
          { code: "130203", name: "路北区" },
          { code: "130204", name: "古冶区" },
          { code: "130205", name: "开平区" },
          { code: "130207", name: "丰南区" },
          { code: "130208", name: "丰润区" },
          { code: "130209", name: "曹妃甸区" },
          { code: "130224", name: "滦南县" },
          { code: "130225", name: "乐亭县" },
          { code: "130227", name: "迁西县" },
          { code: "130229", name: "玉田县" }
        ]
      },
      {
        code: "130300",
        name: "秦皇岛市",
        children: [
          { code: "130302", name: "海港区" },
          { code: "130303", name: "山海关区" },
          { code: "130304", name: "北戴河区" },
          { code: "130306", name: "抚宁区" },
          { code: "130321", name: "青龙满族自治县" },
          { code: "130322", name: "昌黎县" },
          { code: "130324", name: "卢龙县" }
        ]
      }
    ]
  },
  {
    code: "140000",
    name: "山西省",
    children: [
      {
        code: "140100",
        name: "太原市",
        children: [
          { code: "140105", name: "小店区" },
          { code: "140106", name: "迎泽区" },
          { code: "140107", name: "杏花岭区" },
          { code: "140108", name: "尖草坪区" },
          { code: "140109", name: "万柏林区" },
          { code: "140110", name: "晋源区" },
          { code: "140121", name: "清徐县" },
          { code: "140122", name: "阳曲县" },
          { code: "140123", name: "娄烦县" },
          { code: "140181", name: "古交市" }
        ]
      },
      {
        code: "140200",
        name: "大同市",
        children: [
          { code: "140212", name: "新荣区" },
          { code: "140213", name: "平城区" },
          { code: "140214", name: "云冈区" },
          { code: "140215", name: "云州区" },
          { code: "140221", name: "阳高县" },
          { code: "140222", name: "天镇县" },
          { code: "140223", name: "广灵县" },
          { code: "140224", name: "灵丘县" },
          { code: "140225", name: "浑源县" },
          { code: "140226", name: "左云县" }
        ]
      }
    ]
  },
  {
    code: "150000",
    name: "内蒙古自治区",
    children: [
      {
        code: "150100",
        name: "呼和浩特市",
        children: [
          { code: "150102", name: "新城区" },
          { code: "150103", name: "回民区" },
          { code: "150104", name: "玉泉区" },
          { code: "150105", name: "赛罕区" },
          { code: "150121", name: "土默特左旗" },
          { code: "150122", name: "托克托县" },
          { code: "150123", name: "和林格尔县" },
          { code: "150124", name: "清水河县" },
          { code: "150125", name: "武川县" }
        ]
      },
      {
        code: "150200",
        name: "包头市",
        children: [
          { code: "150202", name: "东河区" },
          { code: "150203", name: "昆都仑区" },
          { code: "150204", name: "青山区" },
          { code: "150205", name: "石拐区" },
          { code: "150206", name: "白云鄂博矿区" },
          { code: "150207", name: "九原区" },
          { code: "150221", name: "土默特右旗" },
          { code: "150222", name: "固阳县" },
          { code: "150223", name: "达尔罕茂明安联合旗" }
        ]
      }
    ]
  },
  {
    code: "210000",
    name: "辽宁省",
    children: [
      {
        code: "210100",
        name: "沈阳市",
        children: [
          { code: "210102", name: "和平区" },
          { code: "210103", name: "沈河区" },
          { code: "210104", name: "大东区" },
          { code: "210105", name: "皇姑区" },
          { code: "210106", name: "铁西区" },
          { code: "210111", name: "苏家屯区" },
          { code: "210112", name: "浑南区" },
          { code: "210113", name: "沈北新区" },
          { code: "210114", name: "于洪区" },
          { code: "210115", name: "辽中区" },
          { code: "210123", name: "康平县" },
          { code: "210124", name: "法库县" },
          { code: "210181", name: "新民市" }
        ]
      },
      {
        code: "210200",
        name: "大连市",
        children: [
          { code: "210202", name: "中山区" },
          { code: "210203", name: "西岗区" },
          { code: "210204", name: "沙河口区" },
          { code: "210211", name: "甘井子区" },
          { code: "210212", name: "旅顺口区" },
          { code: "210213", name: "金州区" },
          { code: "210214", name: "普兰店区" },
          { code: "210224", name: "长海县" },
          { code: "210281", name: "瓦房店市" },
          { code: "210283", name: "庄河市" }
        ]
      }
    ]
  },
  {
    code: "220000",
    name: "吉林省",
    children: [
      {
        code: "220100",
        name: "长春市",
        children: [
          { code: "220102", name: "南关区" },
          { code: "220103", name: "宽城区" },
          { code: "220104", name: "朝阳区" },
          { code: "220105", name: "二道区" },
          { code: "220106", name: "绿园区" },
          { code: "220112", name: "双阳区" },
          { code: "220113", name: "九台区" },
          { code: "220122", name: "农安县" },
          { code: "220182", name: "榆树市" },
          { code: "220183", name: "德惠市" }
        ]
      },
      {
        code: "220200",
        name: "吉林市",
        children: [
          { code: "220202", name: "昌邑区" },
          { code: "220203", name: "龙潭区" },
          { code: "220204", name: "船营区" },
          { code: "220211", name: "丰满区" },
          { code: "220221", name: "永吉县" },
          { code: "220281", name: "蛟河市" },
          { code: "220282", name: "桦甸市" },
          { code: "220283", name: "舒兰市" },
          { code: "220284", name: "磐石市" }
        ]
      }
    ]
  },
  {
    code: "230000",
    name: "黑龙江省",
    children: [
      {
        code: "230100",
        name: "哈尔滨市",
        children: [
          { code: "230102", name: "道里区" },
          { code: "230103", name: "南岗区" },
          { code: "230104", name: "道外区" },
          { code: "230108", name: "平房区" },
          { code: "230109", name: "松北区" },
          { code: "230110", name: "香坊区" },
          { code: "230111", name: "呼兰区" },
          { code: "230112", name: "阿城区" },
          { code: "230113", name: "双城区" },
          { code: "230123", name: "依兰县" },
          { code: "230124", name: "方正县" },
          { code: "230125", name: "宾县" },
          { code: "230126", name: "巴彦县" }
        ]
      },
      {
        code: "230200",
        name: "齐齐哈尔市",
        children: [
          { code: "230202", name: "龙沙区" },
          { code: "230203", name: "建华区" },
          { code: "230204", name: "铁锋区" },
          { code: "230205", name: "昂昂溪区" },
          { code: "230206", name: "富拉尔基区" },
          { code: "230207", name: "碾子山区" },
          { code: "230208", name: "梅里斯达斡尔族区" },
          { code: "230221", name: "龙江县" },
          { code: "230223", name: "依安县" },
          { code: "230224", name: "泰来县" }
        ]
      }
    ]
  },
  {
    code: "310000",
    name: "上海市",
    children: [
      {
        code: "310100",
        name: "上海市",
        children: [
          { code: "310101", name: "黄浦区" },
          { code: "310104", name: "徐汇区" },
          { code: "310105", name: "长宁区" },
          { code: "310106", name: "静安区" },
          { code: "310107", name: "普陀区" },
          { code: "310109", name: "虹口区" },
          { code: "310110", name: "杨浦区" },
          { code: "310112", name: "闵行区" },
          { code: "310113", name: "宝山区" },
          { code: "310114", name: "嘉定区" },
          { code: "310115", name: "浦东新区" },
          { code: "310116", name: "金山区" },
          { code: "310117", name: "松江区" },
          { code: "310118", name: "青浦区" },
          { code: "310120", name: "奉贤区" },
          { code: "310151", name: "崇明区" }
        ]
      }
    ]
  },
  {
    code: "320000",
    name: "江苏省",
    children: [
      {
        code: "320100",
        name: "南京市",
        children: [
          { code: "320102", name: "玄武区" },
          { code: "320104", name: "秦淮区" },
          { code: "320105", name: "建邺区" },
          { code: "320106", name: "鼓楼区" },
          { code: "320111", name: "浦口区" },
          { code: "320113", name: "栖霞区" },
          { code: "320114", name: "雨花台区" },
          { code: "320115", name: "江宁区" },
          { code: "320116", name: "六合区" },
          { code: "320117", name: "溧水区" },
          { code: "320118", name: "高淳区" }
        ]
      },
      {
        code: "320200",
        name: "无锡市",
        children: [
          { code: "320205", name: "锡山区" },
          { code: "320206", name: "惠山区" },
          { code: "320211", name: "滨湖区" },
          { code: "320213", name: "梁溪区" },
          { code: "320214", name: "新吴区" },
          { code: "320281", name: "江阴市" },
          { code: "320282", name: "宜兴市" }
        ]
      },
      {
        code: "320300",
        name: "徐州市",
        children: [
          { code: "320302", name: "鼓楼区" },
          { code: "320303", name: "云龙区" },
          { code: "320305", name: "贾汪区" },
          { code: "320311", name: "泉山区" },
          { code: "320312", name: "铜山区" },
          { code: "320321", name: "丰县" },
          { code: "320322", name: "沛县" },
          { code: "320324", name: "睢宁县" },
          { code: "320381", name: "新沂市" },
          { code: "320382", name: "邳州市" }
        ]
      },
      {
        code: "320500",
        name: "苏州市",
        children: [
          { code: "320505", name: "虎丘区" },
          { code: "320506", name: "吴中区" },
          { code: "320507", name: "相城区" },
          { code: "320508", name: "姑苏区" },
          { code: "320509", name: "吴江区" },
          { code: "320581", name: "常熟市" },
          { code: "320582", name: "张家港市" },
          { code: "320583", name: "昆山市" },
          { code: "320585", name: "太仓市" }
        ]
      }
    ]
  },
  {
    code: "330000",
    name: "浙江省",
    children: [
      {
        code: "330100",
        name: "杭州市",
        children: [
          { code: "330102", name: "上城区" },
          { code: "330103", name: "下城区" },
          { code: "330104", name: "江干区" },
          { code: "330105", name: "拱墅区" },
          { code: "330106", name: "西湖区" },
          { code: "330108", name: "滨江区" },
          { code: "330109", name: "萧山区" },
          { code: "330110", name: "余杭区" },
          { code: "330111", name: "富阳区" },
          { code: "330112", name: "临安区" },
          { code: "330122", name: "桐庐县" },
          { code: "330127", name: "淳安县" },
          { code: "330182", name: "建德市" }
        ]
      },
      {
        code: "330200",
        name: "宁波市",
        children: [
          { code: "330203", name: "海曙区" },
          { code: "330205", name: "江北区" },
          { code: "330206", name: "北仑区" },
          { code: "330211", name: "镇海区" },
          { code: "330212", name: "鄞州区" },
          { code: "330213", name: "奉化区" },
          { code: "330225", name: "象山县" },
          { code: "330226", name: "宁海县" },
          { code: "330281", name: "余姚市" },
          { code: "330282", name: "慈溪市" }
        ]
      },
      {
        code: "330300",
        name: "温州市",
        children: [
          { code: "330302", name: "鹿城区" },
          { code: "330303", name: "龙湾区" },
          { code: "330304", name: "瓯海区" },
          { code: "330305", name: "洞头区" },
          { code: "330324", name: "永嘉县" },
          { code: "330326", name: "平阳县" },
          { code: "330327", name: "苍南县" },
          { code: "330328", name: "文成县" },
          { code: "330329", name: "泰顺县" },
          { code: "330381", name: "瑞安市" },
          { code: "330382", name: "乐清市" }
        ]
      }
    ]
  },
  {
    code: "340000",
    name: "安徽省",
    children: [
      {
        code: "340100",
        name: "合肥市",
        children: [
          { code: "340102", name: "瑶海区" },
          { code: "340103", name: "庐阳区" },
          { code: "340104", name: "蜀山区" },
          { code: "340111", name: "包河区" },
          { code: "340121", name: "长丰县" },
          { code: "340122", name: "肥东县" },
          { code: "340123", name: "肥西县" },
          { code: "340124", name: "庐江县" },
          { code: "340181", name: "巢湖市" }
        ]
      },
      {
        code: "340200",
        name: "芜湖市",
        children: [
          { code: "340202", name: "镜湖区" },
          { code: "340203", name: "弋江区" },
          { code: "340207", name: "鸠江区" },
          { code: "340208", name: "三山区" },
          { code: "340221", name: "芜湖县" },
          { code: "340222", name: "繁昌县" },
          { code: "340223", name: "南陵县" },
          { code: "340225", name: "无为市" }
        ]
      }
    ]
  },
  {
    code: "350000",
    name: "福建省",
    children: [
      {
        code: "350100",
        name: "福州市",
        children: [
          { code: "350102", name: "鼓楼区" },
          { code: "350103", name: "台江区" },
          { code: "350104", name: "仓山区" },
          { code: "350105", name: "马尾区" },
          { code: "350111", name: "晋安区" },
          { code: "350112", name: "长乐区" },
          { code: "350121", name: "闽侯县" },
          { code: "350122", name: "连江县" },
          { code: "350123", name: "罗源县" },
          { code: "350124", name: "闽清县" },
          { code: "350125", name: "永泰县" },
          { code: "350128", name: "平潭县" },
          { code: "350181", name: "福清市" }
        ]
      },
      {
        code: "350200",
        name: "厦门市",
        children: [
          { code: "350203", name: "思明区" },
          { code: "350205", name: "海沧区" },
          { code: "350206", name: "湖里区" },
          { code: "350211", name: "集美区" },
          { code: "350212", name: "同安区" },
          { code: "350213", name: "翔安区" }
        ]
      }
    ]
  },
  {
    code: "360000",
    name: "江西省",
    children: [
      {
        code: "360100",
        name: "南昌市",
        children: [
          { code: "360102", name: "东湖区" },
          { code: "360103", name: "西湖区" },
          { code: "360104", name: "青云谱区" },
          { code: "360105", name: "湾里区" },
          { code: "360111", name: "青山湖区" },
          { code: "360112", name: "新建区" },
          { code: "360121", name: "南昌县" },
          { code: "360123", name: "安义县" },
          { code: "360124", name: "进贤县" }
        ]
      },
      {
        code: "360200",
        name: "景德镇市",
        children: [
          { code: "360202", name: "昌江区" },
          { code: "360203", name: "珠山区" },
          { code: "360222", name: "浮梁县" },
          { code: "360281", name: "乐平市" }
        ]
      }
    ]
  },
  {
    code: "370000",
    name: "山东省",
    children: [
      {
        code: "370100",
        name: "济南市",
        children: [
          { code: "370102", name: "历下区" },
          { code: "370103", name: "市中区" },
          { code: "370104", name: "槐荫区" },
          { code: "370105", name: "天桥区" },
          { code: "370112", name: "历城区" },
          { code: "370113", name: "长清区" },
          { code: "370114", name: "章丘区" },
          { code: "370115", name: "济阳区" },
          { code: "370116", name: "莱芜区" },
          { code: "370117", name: "钢城区" },
          { code: "370124", name: "平阴县" },
          { code: "370126", name: "商河县" }
        ]
      },
      {
        code: "370200",
        name: "青岛市",
        children: [
          { code: "370202", name: "市南区" },
          { code: "370203", name: "市北区" },
          { code: "370211", name: "黄岛区" },
          { code: "370212", name: "崂山区" },
          { code: "370213", name: "李沧区" },
          { code: "370214", name: "城阳区" },
          { code: "370215", name: "即墨区" },
          { code: "370281", name: "胶州市" },
          { code: "370283", name: "平度市" },
          { code: "370285", name: "莱西市" }
        ]
      }
    ]
  },
  {
    code: "410000",
    name: "河南省",
    children: [
      {
        code: "410100",
        name: "郑州市",
        children: [
          { code: "410102", name: "中原区" },
          { code: "410103", name: "二七区" },
          { code: "410104", name: "管城回族区" },
          { code: "410105", name: "金水区" },
          { code: "410106", name: "上街区" },
          { code: "410108", name: "惠济区" },
          { code: "410122", name: "中牟县" },
          { code: "410181", name: "巩义市" },
          { code: "410182", name: "荥阳市" },
          { code: "410183", name: "新密市" },
          { code: "410184", name: "新郑市" },
          { code: "410185", name: "登封市" }
        ]
      },
      {
        code: "410200",
        name: "开封市",
        children: [
          { code: "410202", name: "龙亭区" },
          { code: "410203", name: "顺河回族区" },
          { code: "410204", name: "鼓楼区" },
          { code: "410205", name: "禹王台区" },
          { code: "410212", name: "祥符区" },
          { code: "410221", name: "杞县" },
          { code: "410222", name: "通许县" },
          { code: "410223", name: "尉氏县" },
          { code: "410225", name: "兰考县" }
        ]
      }
    ]
  },
  {
    code: "420000",
    name: "湖北省",
    children: [
      {
        code: "420100",
        name: "武汉市",
        children: [
          { code: "420102", name: "江岸区" },
          { code: "420103", name: "江汉区" },
          { code: "420104", name: "硚口区" },
          { code: "420105", name: "汉阳区" },
          { code: "420106", name: "武昌区" },
          { code: "420107", name: "青山区" },
          { code: "420111", name: "洪山区" },
          { code: "420112", name: "东西湖区" },
          { code: "420113", name: "汉南区" },
          { code: "420114", name: "蔡甸区" },
          { code: "420115", name: "江夏区" },
          { code: "420116", name: "黄陂区" },
          { code: "420117", name: "新洲区" }
        ]
      },
      {
        code: "420200",
        name: "黄石市",
        children: [
          { code: "420202", name: "黄石港区" },
          { code: "420203", name: "西塞山区" },
          { code: "420204", name: "下陆区" },
          { code: "420205", name: "铁山区" },
          { code: "420222", name: "阳新县" },
          { code: "420281", name: "大冶市" }
        ]
      }
    ]
  },
  {
    code: "430000",
    name: "湖南省",
    children: [
      {
        code: "430100",
        name: "长沙市",
        children: [
          { code: "430102", name: "芙蓉区" },
          { code: "430103", name: "天心区" },
          { code: "430104", name: "岳麓区" },
          { code: "430105", name: "开福区" },
          { code: "430111", name: "雨花区" },
          { code: "430112", name: "望城区" },
          { code: "430121", name: "长沙县" },
          { code: "430181", name: "浏阳市" },
          { code: "430182", name: "宁乡市" }
        ]
      },
      {
        code: "430200",
        name: "株洲市",
        children: [
          { code: "430202", name: "荷塘区" },
          { code: "430203", name: "芦淞区" },
          { code: "430204", name: "石峰区" },
          { code: "430211", name: "天元区" },
          { code: "430212", name: "渌口区" },
          { code: "430223", name: "攸县" },
          { code: "430224", name: "茶陵县" },
          { code: "430225", name: "炎陵县" },
          { code: "430281", name: "醴陵市" }
        ]
      }
    ]
  },
  {
    code: "440000",
    name: "广东省",
    children: [
      {
        code: "440100",
        name: "广州市",
        children: [
          { code: "440103", name: "荔湾区" },
          { code: "440104", name: "越秀区" },
          { code: "440105", name: "海珠区" },
          { code: "440106", name: "天河区" },
          { code: "440111", name: "白云区" },
          { code: "440112", name: "黄埔区" },
          { code: "440113", name: "番禺区" },
          { code: "440114", name: "花都区" },
          { code: "440115", name: "南沙区" },
          { code: "440117", name: "从化区" },
          { code: "440118", name: "增城区" }
        ]
      },
      {
        code: "440300",
        name: "深圳市",
        children: [
          { code: "440303", name: "罗湖区" },
          { code: "440304", name: "福田区" },
          { code: "440305", name: "南山区" },
          { code: "440306", name: "宝安区" },
          { code: "440307", name: "龙岗区" },
          { code: "440308", name: "盐田区" },
          { code: "440309", name: "龙华区" },
          { code: "440310", name: "坪山区" },
          { code: "440311", name: "光明区" }
        ]
      },
      {
        code: "440600",
        name: "佛山市",
        children: [
          { code: "440604", name: "禅城区" },
          { code: "440605", name: "南海区" },
          { code: "440606", name: "顺德区" },
          { code: "440607", name: "三水区" },
          { code: "440608", name: "高明区" }
        ]
      },
      {
        code: "440400",
        name: "珠海市",
        children: [
          { code: "440402", name: "香洲区" },
          { code: "440403", name: "斗门区" },
          { code: "440404", name: "金湾区" }
        ]
      }
    ]
  },
  {
    code: "450000",
    name: "广西壮族自治区",
    children: [
      {
        code: "450100",
        name: "南宁市",
        children: [
          { code: "450102", name: "兴宁区" },
          { code: "450103", name: "青秀区" },
          { code: "450105", name: "江南区" },
          { code: "450107", name: "西乡塘区" },
          { code: "450108", name: "良庆区" },
          { code: "450109", name: "邕宁区" },
          { code: "450110", name: "武鸣区" },
          { code: "450123", name: "隆安县" },
          { code: "450124", name: "马山县" },
          { code: "450125", name: "上林县" },
          { code: "450126", name: "宾阳县" },
          { code: "450127", name: "横县" }
        ]
      },
      {
        code: "450200",
        name: "柳州市",
        children: [
          { code: "450202", name: "城中区" },
          { code: "450203", name: "鱼峰区" },
          { code: "450204", name: "柳南区" },
          { code: "450205", name: "柳北区" },
          { code: "450206", name: "柳江区" },
          { code: "450221", name: "柳城县" },
          { code: "450223", name: "鹿寨县" },
          { code: "450224", name: "融安县" },
          { code: "450225", name: "融水苗族自治县" },
          { code: "450226", name: "三江侗族自治县" }
        ]
      }
    ]
  },
  {
    code: "460000",
    name: "海南省",
    children: [
      {
        code: "460100",
        name: "海口市",
        children: [
          { code: "460105", name: "秀英区" },
          { code: "460106", name: "龙华区" },
          { code: "460107", name: "琼山区" },
          { code: "460108", name: "美兰区" }
        ]
      },
      {
        code: "460200",
        name: "三亚市",
        children: [
          { code: "460202", name: "海棠区" },
          { code: "460203", name: "吉阳区" },
          { code: "460204", name: "天涯区" },
          { code: "460205", name: "崖州区" }
        ]
      }
    ]
  },
  {
    code: "500000",
    name: "重庆市",
    children: [
      {
        code: "500100",
        name: "重庆市",
        children: [
          { code: "500101", name: "万州区" },
          { code: "500102", name: "涪陵区" },
          { code: "500103", name: "渝中区" },
          { code: "500104", name: "大渡口区" },
          { code: "500105", name: "江北区" },
          { code: "500106", name: "沙坪坝区" },
          { code: "500107", name: "九龙坡区" },
          { code: "500108", name: "南岸区" },
          { code: "500109", name: "北碚区" },
          { code: "500110", name: "綦江区" },
          { code: "500111", name: "大足区" },
          { code: "500112", name: "渝北区" },
          { code: "500113", name: "巴南区" },
          { code: "500114", name: "黔江区" },
          { code: "500115", name: "长寿区" },
          { code: "500116", name: "江津区" },
          { code: "500117", name: "合川区" },
          { code: "500118", name: "永川区" },
          { code: "500119", name: "南川区" },
          { code: "500120", name: "璧山区" },
          { code: "500151", name: "铜梁区" },
          { code: "500152", name: "潼南区" },
          { code: "500153", name: "荣昌区" },
          { code: "500154", name: "开州区" },
          { code: "500155", name: "梁平区" },
          { code: "500156", name: "武隆区" }
        ]
      }
    ]
  },
  {
    code: "510000",
    name: "四川省",
    children: [
      {
        code: "510100",
        name: "成都市",
        children: [
          { code: "510104", name: "锦江区" },
          { code: "510105", name: "青羊区" },
          { code: "510106", name: "金牛区" },
          { code: "510107", name: "武侯区" },
          { code: "510108", name: "成华区" },
          { code: "510112", name: "龙泉驿区" },
          { code: "510113", name: "青白江区" },
          { code: "510114", name: "新都区" },
          { code: "510115", name: "温江区" },
          { code: "510116", name: "双流区" },
          { code: "510117", name: "郫都区" },
          { code: "510121", name: "金堂县" },
          { code: "510129", name: "大邑县" },
          { code: "510131", name: "蒲江县" },
          { code: "510132", name: "新津县" },
          { code: "510181", name: "都江堰市" },
          { code: "510182", name: "彭州市" },
          { code: "510183", name: "邛崃市" },
          { code: "510184", name: "崇州市" },
          { code: "510185", name: "简阳市" }
        ]
      },
      {
        code: "510300",
        name: "自贡市",
        children: [
          { code: "510302", name: "自流井区" },
          { code: "510303", name: "贡井区" },
          { code: "510304", name: "大安区" },
          { code: "510311", name: "沿滩区" },
          { code: "510321", name: "荣县" },
          { code: "510322", name: "富顺县" }
        ]
      }
    ]
  },
  {
    code: "520000",
    name: "贵州省",
    children: [
      {
        code: "520100",
        name: "贵阳市",
        children: [
          { code: "520102", name: "南明区" },
          { code: "520103", name: "云岩区" },
          { code: "520111", name: "花溪区" },
          { code: "520112", name: "乌当区" },
          { code: "520113", name: "白云区" },
          { code: "520115", name: "观山湖区" },
          { code: "520121", name: "开阳县" },
          { code: "520122", name: "息烽县" },
          { code: "520123", name: "修文县" },
          { code: "520181", name: "清镇市" }
        ]
      },
      {
        code: "520200",
        name: "六盘水市",
        children: [
          { code: "520201", name: "钟山区" },
          { code: "520203", name: "六枝特区" },
          { code: "520221", name: "水城县" },
          { code: "520281", name: "盘州市" }
        ]
      }
    ]
  },
  {
    code: "530000",
    name: "云南省",
    children: [
      {
        code: "530100",
        name: "昆明市",
        children: [
          { code: "530102", name: "五华区" },
          { code: "530103", name: "盘龙区" },
          { code: "530111", name: "官渡区" },
          { code: "530112", name: "西山区" },
          { code: "530113", name: "东川区" },
          { code: "530114", name: "呈贡区" },
          { code: "530115", name: "晋宁区" },
          { code: "530124", name: "富民县" },
          { code: "530125", name: "宜良县" },
          { code: "530126", name: "石林彝族自治县" },
          { code: "530127", name: "嵩明县" },
          { code: "530128", name: "禄劝彝族苗族自治县" },
          { code: "530129", name: "寻甸回族彝族自治县" },
          { code: "530181", name: "安宁市" }
        ]
      },
      {
        code: "530300",
        name: "曲靖市",
        children: [
          { code: "530302", name: "麒麟区" },
          { code: "530303", name: "沾益区" },
          { code: "530304", name: "马龙区" },
          { code: "530322", name: "陆良县" },
          { code: "530323", name: "师宗县" },
          { code: "530324", name: "罗平县" },
          { code: "530325", name: "富源县" },
          { code: "530326", name: "会泽县" },
          { code: "530381", name: "宣威市" }
        ]
      }
    ]
  },
  {
    code: "540000",
    name: "西藏自治区",
    children: [
      {
        code: "540100",
        name: "拉萨市",
        children: [
          { code: "540102", name: "城关区" },
          { code: "540103", name: "堆龙德庆区" },
          { code: "540104", name: "达孜区" },
          { code: "540121", name: "林周县" },
          { code: "540122", name: "当雄县" },
          { code: "540123", name: "尼木县" },
          { code: "540124", name: "曲水县" },
          { code: "540127", name: "墨竹工卡县" }
        ]
      },
      {
        code: "540200",
        name: "日喀则市",
        children: [
          { code: "540202", name: "桑珠孜区" },
          { code: "540221", name: "南木林县" },
          { code: "540222", name: "江孜县" },
          { code: "540223", name: "定日县" },
          { code: "540224", name: "萨迦县" },
          { code: "540225", name: "拉孜县" },
          { code: "540226", name: "昂仁县" },
          { code: "540227", name: "谢通门县" }
        ]
      }
    ]
  },
  {
    code: "610000",
    name: "陕西省",
    children: [
      {
        code: "610100",
        name: "西安市",
        children: [
          { code: "610102", name: "新城区" },
          { code: "610103", name: "碑林区" },
          { code: "610104", name: "莲湖区" },
          { code: "610111", name: "灞桥区" },
          { code: "610112", name: "未央区" },
          { code: "610113", name: "雁塔区" },
          { code: "610114", name: "阎良区" },
          { code: "610115", name: "临潼区" },
          { code: "610116", name: "长安区" },
          { code: "610117", name: "高陵区" },
          { code: "610118", name: "鄠邑区" },
          { code: "610122", name: "蓝田县" },
          { code: "610124", name: "周至县" }
        ]
      },
      {
        code: "610200",
        name: "铜川市",
        children: [
          { code: "610202", name: "王益区" },
          { code: "610203", name: "印台区" },
          { code: "610204", name: "耀州区" },
          { code: "610222", name: "宜君县" }
        ]
      }
    ]
  },
  {
    code: "620000",
    name: "甘肃省",
    children: [
      {
        code: "620100",
        name: "兰州市",
        children: [
          { code: "620102", name: "城关区" },
          { code: "620103", name: "七里河区" },
          { code: "620104", name: "西固区" },
          { code: "620105", name: "安宁区" },
          { code: "620111", name: "红古区" },
          { code: "620121", name: "永登县" },
          { code: "620122", name: "皋兰县" },
          { code: "620123", name: "榆中县" }
        ]
      },
      {
        code: "620200",
        name: "嘉峪关市",
        children: [
          { code: "620201", name: "嘉峪关市" }
        ]
      }
    ]
  },
  {
    code: "630000",
    name: "青海省",
    children: [
      {
        code: "630100",
        name: "西宁市",
        children: [
          { code: "630102", name: "城东区" },
          { code: "630103", name: "城中区" },
          { code: "630104", name: "城西区" },
          { code: "630105", name: "城北区" },
          { code: "630121", name: "大通回族土族自治县" },
          { code: "630122", name: "湟中县" },
          { code: "630123", name: "湟源县" }
        ]
      },
      {
        code: "630200",
        name: "海东市",
        children: [
          { code: "630202", name: "乐都区" },
          { code: "630203", name: "平安区" },
          { code: "630222", name: "民和回族土族自治县" },
          { code: "630223", name: "互助土族自治县" },
          { code: "630224", name: "化隆回族自治县" },
          { code: "630225", name: "循化撒拉族自治县" }
        ]
      }
    ]
  },
  {
    code: "640000",
    name: "宁夏回族自治区",
    children: [
      {
        code: "640100",
        name: "银川市",
        children: [
          { code: "640104", name: "兴庆区" },
          { code: "640105", name: "西夏区" },
          { code: "640106", name: "金凤区" },
          { code: "640121", name: "永宁县" },
          { code: "640122", name: "贺兰县" },
          { code: "640181", name: "灵武市" }
        ]
      },
      {
        code: "640200",
        name: "石嘴山市",
        children: [
          { code: "640202", name: "大武口区" },
          { code: "640205", name: "惠农区" },
          { code: "640221", name: "平罗县" }
        ]
      }
    ]
  },
  {
    code: "650000",
    name: "新疆维吾尔自治区",
    children: [
      {
        code: "650100",
        name: "乌鲁木齐市",
        children: [
          { code: "650102", name: "天山区" },
          { code: "650103", name: "沙依巴克区" },
          { code: "650104", name: "新市区" },
          { code: "650105", name: "水磨沟区" },
          { code: "650106", name: "头屯河区" },
          { code: "650107", name: "达坂城区" },
          { code: "650109", name: "米东区" },
          { code: "650121", name: "乌鲁木齐县" }
        ]
      },
      {
        code: "650200",
        name: "克拉玛依市",
        children: [
          { code: "650202", name: "独山子区" },
          { code: "650203", name: "克拉玛依区" },
          { code: "650204", name: "白碱滩区" },
          { code: "650205", name: "乌尔禾区" }
        ]
      }
    ]
  }
];

export default regionData; 